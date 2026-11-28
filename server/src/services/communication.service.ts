import { getSupabaseAdmin } from '../config/supabase.js';
import { AppError } from '../middleware/errorHandler.js';
import { ensureProfileForClerkUser } from './onboarding.service.js';
import type { ReportUserInput } from '../validators/communication.validator.js';

export interface FormattedConversation {
  id: string;
  type: 'direct' | 'match' | 'community';
  matchId?: string | null;
  communityId?: string | null;
  match?: {
    id: string;
    title: string;
    status: string;
    gameName?: string;
    iconName?: string;
  } | null;
  recipient?: {
    id: string;
    displayName: string;
    avatarUrl: string | null;
    role: string;
    ageGroup?: string | null;
  } | null;
  lastMessage?: {
    id: string;
    content: string;
    senderId: string;
    createdAt: string;
  } | null;
  unreadCount: number;
  updatedAt: string;
  createdAt: string;
}

/**
 * Start or get an existing direct 1-on-1 conversation
 */
export async function getOrCreateDirectConversation(
  clerkUserId: string,
  recipientProfileId: string
): Promise<FormattedConversation> {
  const supabase = getSupabaseAdmin();
  const currentProfile = await ensureProfileForClerkUser(clerkUserId);

  if (currentProfile.id === recipientProfileId) {
    throw new AppError('Cannot start a direct conversation with yourself', 400);
  }

  // 1. Fetch recipient profile
  const { data: recipient, error: recipientErr } = await supabase
    .from('profiles')
    .select('id, display_name, avatar_url, age_group, role')
    .eq('id', recipientProfileId)
    .single();

  if (recipientErr || !recipient) {
    throw new AppError('Recipient profile not found', 404);
  }

  // 2. Adult-Minor Safety Guard
  if (
    (currentProfile.age_group === 'below_18' && recipient.age_group === '18_and_above') ||
    (currentProfile.age_group === '18_and_above' && recipient.age_group === 'below_18')
  ) {
    throw new AppError(
      'Direct messaging between adults and minors is restricted for safety.',
      403
    );
  }

  // 3. Check if either user has blocked the other
  const { data: blockedCheck, error: blockErr } = await supabase
    .from('blocked_users')
    .select('id')
    .or(
      `and(blocker_id.eq.${currentProfile.id},blocked_id.eq.${recipient.id}),and(blocker_id.eq.${recipient.id},blocked_id.eq.${currentProfile.id})`
    )
    .limit(1);

  if (blockErr) throw new AppError(blockErr.message, 500);
  if (blockedCheck && blockedCheck.length > 0) {
    throw new AppError(
      'Cannot start conversation: One of the accounts has blocked the other.',
      403
    );
  }

  // 4. Check for existing direct conversation between both profiles
  const { data: myMemberships } = await supabase
    .from('conversation_members')
    .select('conversation_id, conversations!inner(id, conversation_type, created_at, updated_at)')
    .eq('profile_id', currentProfile.id)
    .eq('conversations.conversation_type', 'direct');

  let existingConv: any = null;
  if (myMemberships && myMemberships.length > 0) {
    const convIds = myMemberships.map((m: any) => m.conversation_id);
    const { data: partnerMemberships } = await supabase
      .from('conversation_members')
      .select('conversation_id')
      .eq('profile_id', recipient.id)
      .in('conversation_id', convIds)
      .limit(1);

    if (partnerMemberships && partnerMemberships.length > 0) {
      const convId = partnerMemberships[0].conversation_id;
      const found = myMemberships.find((m: any) => m.conversation_id === convId);
      if (found) {
        existingConv = found.conversations;
      }
    }
  }

  if (existingConv) {
    return {
      id: existingConv.id,
      type: 'direct',
      recipient: {
        id: recipient.id,
        displayName: recipient.display_name,
        avatarUrl: recipient.avatar_url,
        role: recipient.role,
        ageGroup: recipient.age_group,
      },
      unreadCount: 0,
      createdAt: existingConv.created_at,
      updatedAt: existingConv.updated_at,
    };
  }

  // 5. Create new direct conversation
  const { data: newConv, error: createConvErr } = await supabase
    .from('conversations')
    .insert({
      conversation_type: 'direct',
    })
    .select()
    .single();

  if (createConvErr || !newConv) {
    throw new AppError(createConvErr?.message || 'Failed to create conversation', 500);
  }

  // Add both members
  const { error: membersErr } = await supabase.from('conversation_members').insert([
    {
      conversation_id: newConv.id,
      profile_id: currentProfile.id,
    },
    {
      conversation_id: newConv.id,
      profile_id: recipient.id,
    },
  ]);

  if (membersErr) {
    throw new AppError(membersErr.message, 500);
  }

  return {
    id: newConv.id,
    type: 'direct',
    recipient: {
      id: recipient.id,
      displayName: recipient.display_name,
      avatarUrl: recipient.avatar_url,
      role: recipient.role,
      ageGroup: recipient.age_group,
    },
    unreadCount: 0,
    createdAt: newConv.created_at,
    updatedAt: newConv.updated_at,
  };
}

/**
 * Get or create match group chat (for confirmed participants and organizer)
 */
export async function getOrCreateMatchConversation(
  clerkUserId: string,
  matchId: string
): Promise<FormattedConversation> {
  const supabase = getSupabaseAdmin();
  const currentProfile = await ensureProfileForClerkUser(clerkUserId);

  // 1. Fetch match and verify existence
  const { data: match, error: matchErr } = await supabase
    .from('matches')
    .select('id, organizer_id, status, match_date, start_time, games(id, name, slug, icon_name)')
    .eq('id', matchId)
    .single();

  if (matchErr || !match) {
    throw new AppError('Match not found', 404);
  }

  // 2. Authorization check: must be organizer or confirmed participant
  const isOrganizer = match.organizer_id === currentProfile.id;
  let isParticipant = isOrganizer;

  if (!isOrganizer) {
    const { data: part } = await supabase
      .from('match_participants')
      .select('id')
      .eq('match_id', matchId)
      .eq('profile_id', currentProfile.id)
      .eq('status', 'confirmed')
      .maybeSingle();

    if (part) isParticipant = true;
  }

  if (!isParticipant) {
    throw new AppError(
      'You must be an organizer or confirmed participant to access match group chat',
      403
    );
  }

  // 3. Find or create match conversation
  let { data: conv } = await supabase
    .from('conversations')
    .select('id, conversation_type, match_id, created_at, updated_at')
    .eq('match_id', matchId)
    .maybeSingle();

  if (!conv) {
    const { data: created, error: createErr } = await supabase
      .from('conversations')
      .insert({
        conversation_type: 'match',
        match_id: matchId,
      })
      .select()
      .single();

    if (createErr || !created) {
      throw new AppError(createErr?.message || 'Failed to initialize match chat', 500);
    }
    conv = created;
  }

  if (!conv) {
    throw new AppError('Unable to locate or create match chat', 500);
  }

  // 4. Ensure current user is in conversation_members
  await supabase
    .from('conversation_members')
    .upsert(
      {
        conversation_id: conv.id,
        profile_id: currentProfile.id,
      },
      { onConflict: 'conversation_id,profile_id' }
    );

  const game = match.games as any;

  return {
    id: conv.id,
    type: 'match',
    matchId: match.id,
    match: {
      id: match.id,
      title: `${game?.name || 'Match'} (${match.match_date})`,
      status: match.status,
      gameName: game?.name,
      iconName: game?.icon_name,
    },
    unreadCount: 0,
    createdAt: conv.created_at,
    updatedAt: conv.updated_at,
  };
}

/**
 * List all conversations for the current user with unread counts and latest messages
 */
export async function getUserConversations(
  clerkUserId: string
): Promise<FormattedConversation[]> {
  const supabase = getSupabaseAdmin();
  const currentProfile = await ensureProfileForClerkUser(clerkUserId);

  // 1. Fetch user's conversation memberships
  const { data: memberships, error: memberErr } = await supabase
    .from('conversation_members')
    .select(`
      conversation_id,
      last_read_at,
      conversations!inner(
        id,
        conversation_type,
        match_id,
        community_id,
        created_at,
        updated_at,
        matches(
          id,
          match_date,
          start_time,
          status,
          games(id, name, slug, icon_name)
        )
      )
    `)
    .eq('profile_id', currentProfile.id);

  if (memberErr) throw new AppError(memberErr.message, 500);
  if (!memberships || memberships.length === 0) return [];

  const conversationIds = memberships.map((m: any) => m.conversation_id);

  // 2. Fetch other members for direct conversations
  const { data: allMembers, error: allMembersErr } = await supabase
    .from('conversation_members')
    .select(`
      conversation_id,
      profile_id,
      profiles(id, display_name, avatar_url, role, age_group)
    `)
    .in('conversation_id', conversationIds)
    .neq('profile_id', currentProfile.id);

  if (allMembersErr) throw new AppError(allMembersErr.message, 500);

  // 3. Fetch latest messages for each conversation
  const { data: messages, error: msgErr } = await supabase
    .from('messages')
    .select('id, conversation_id, sender_id, content, created_at')
    .in('conversation_id', conversationIds)
    .order('created_at', { ascending: false });

  if (msgErr) throw new AppError(msgErr.message, 500);

  // Group messages and unread counts by conversation
  const lastMessages = new Map<string, any>();
  const unreadCounts = new Map<string, number>();

  for (const m of memberships) {
    unreadCounts.set(m.conversation_id, 0);
  }

  for (const msg of messages || []) {
    if (!lastMessages.has(msg.conversation_id)) {
      lastMessages.set(msg.conversation_id, msg);
    }
  }

  // Count unread
  for (const m of memberships) {
    const lastRead = new Date(m.last_read_at).getTime();
    const convMsgs = (messages || []).filter((msg: any) => msg.conversation_id === m.conversation_id);
    const unread = convMsgs.filter(
      (msg: any) =>
        msg.sender_id !== currentProfile.id && new Date(msg.created_at).getTime() > lastRead
    ).length;
    unreadCounts.set(m.conversation_id, unread);
  }

  // Format conversations
  const result: FormattedConversation[] = memberships.map((m: any) => {
    const conv = m.conversations;
    const match = conv.matches;
    const game = match?.games;

    let recipient: any = null;
    if (conv.conversation_type === 'direct') {
      const partner = (allMembers || []).find((mem: any) => mem.conversation_id === conv.id);
      if (partner && partner.profiles) {
        const p: any = Array.isArray(partner.profiles) ? partner.profiles[0] : partner.profiles;
        if (p) {
          recipient = {
            id: p.id,
            displayName: p.display_name,
            avatarUrl: p.avatar_url,
            role: p.role,
            ageGroup: p.age_group,
          };
        }
      }
    }

    const lastMsg = lastMessages.get(conv.id);

    return {
      id: conv.id,
      type: conv.conversation_type,
      matchId: conv.match_id,
      communityId: conv.community_id,
      match: match
        ? {
            id: match.id,
            title: `${game?.name || 'Match'} (${match.match_date})`,
            status: match.status,
            gameName: game?.name,
            iconName: game?.icon_name,
          }
        : null,
      recipient,
      lastMessage: lastMsg
        ? {
            id: lastMsg.id,
            content: lastMsg.content,
            senderId: lastMsg.sender_id,
            createdAt: lastMsg.created_at,
          }
        : null,
      unreadCount: unreadCounts.get(conv.id) || 0,
      createdAt: conv.created_at,
      updatedAt: conv.updated_at,
    };
  });

  // Sort by updated_at descending
  return result.sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
}

/**
 * Fetch messages for a conversation with pagination and mark as read
 */
export async function getConversationMessages(
  clerkUserId: string,
  conversationId: string,
  page: number = 1,
  limit: number = 50
) {
  const supabase = getSupabaseAdmin();
  const currentProfile = await ensureProfileForClerkUser(clerkUserId);

  // 1. Verify membership
  const { data: membership, error: memErr } = await supabase
    .from('conversation_members')
    .select('id, last_read_at')
    .eq('conversation_id', conversationId)
    .eq('profile_id', currentProfile.id)
    .maybeSingle();

  if (memErr || !membership) {
    throw new AppError('Not authorized to access this conversation', 403);
  }

  // 2. Update last_read_at
  await supabase
    .from('conversation_members')
    .update({ last_read_at: new Date().toISOString() })
    .eq('conversation_id', conversationId)
    .eq('profile_id', currentProfile.id);

  // 3. Fetch conversation metadata
  const { data: conv, error: convErr } = await supabase
    .from('conversations')
    .select(`
      id,
      conversation_type,
      match_id,
      community_id,
      created_at,
      updated_at,
      matches(
        id,
        match_date,
        start_time,
        status,
        games(id, name, slug, icon_name)
      )
    `)
    .eq('id', conversationId)
    .single();

  if (convErr) {
    throw new AppError(`Error fetching conversation: ${convErr.message}`, 500);
  }

  if (!conv) {
    throw new AppError('Conversation not found', 404);
  }

  // Fetch other members
  const { data: members } = await supabase
    .from('conversation_members')
    .select(`
      profile_id,
      profiles(id, display_name, avatar_url, role, age_group)
    `)
    .eq('conversation_id', conversationId);

  // 4. Fetch messages paginated (chronological order)
  const offset = (page - 1) * limit;
  const { data: messages, count, error: msgErr } = await supabase
    .from('messages')
    .select(
      `
      id,
      conversation_id,
      sender_id,
      content,
      created_at,
      profiles:sender_id(id, display_name, avatar_url, role)
    `,
      { count: 'exact' }
    )
    .eq('conversation_id', conversationId)
    .order('created_at', { ascending: true })
    .range(offset, offset + limit - 1);

  if (msgErr) throw new AppError(msgErr.message, 500);

  const total = count || 0;
  const totalPages = Math.ceil(total / limit);

  return {
    conversation: {
      id: conv.id,
      type: conv.conversation_type,
      matchId: conv.match_id,
      communityId: conv.community_id,
      match: (() => {
        const mObj: any = Array.isArray(conv.matches) ? conv.matches[0] : conv.matches;
        if (!mObj) return null;
        const gObj: any = Array.isArray(mObj.games) ? mObj.games[0] : mObj.games;
        return {
          id: mObj.id,
          title: `${gObj?.name || 'Match'} (${mObj.match_date})`,
          status: mObj.status,
          gameName: gObj?.name,
          iconName: gObj?.icon_name,
        };
      })(),
      members: (members || []).map((m: any) => {
        const p = Array.isArray(m.profiles) ? m.profiles[0] : m.profiles;
        return {
          id: p?.id,
          displayName: p?.display_name,
          avatarUrl: p?.avatar_url,
          role: p?.role,
          ageGroup: p?.age_group,
        };
      }),
    },
    messages: (messages || []).map((m: any) => {
      const p = Array.isArray(m.profiles) ? m.profiles[0] : m.profiles;
      return {
        id: m.id,
        conversationId: m.conversation_id,
        senderId: m.sender_id,
        content: m.content,
        createdAt: m.created_at,
        sender: {
          id: p?.id,
          displayName: p?.display_name,
          avatarUrl: p?.avatar_url,
          role: p?.role,
        },
      };
    }),
    pagination: {
      page,
      limit,
      total,
      totalPages,
    },
  };
}

/**
 * Send a message to a conversation
 */
export async function sendMessage(
  clerkUserId: string,
  conversationId: string,
  content: string
) {
  const supabase = getSupabaseAdmin();
  const currentProfile = await ensureProfileForClerkUser(clerkUserId);

  // 1. Verify user is in conversation
  const { data: membership, error: memErr } = await supabase
    .from('conversation_members')
    .select('id')
    .eq('conversation_id', conversationId)
    .eq('profile_id', currentProfile.id)
    .maybeSingle();

  if (memErr || !membership) {
    throw new AppError('You are not a member of this conversation', 403);
  }

  // 2. Fetch conversation details
  const { data: conv, error: convErr } = await supabase
    .from('conversations')
    .select('id, conversation_type, match_id')
    .eq('id', conversationId)
    .single();

  if (convErr) {
    throw new AppError(`Error fetching conversation: ${convErr.message}`, 500);
  }

  if (!conv) {
    throw new AppError('Conversation not found', 404);
  }

  // 3. For direct conversation: check age group & blocking status
  if (conv.conversation_type === 'direct') {
    const { data: otherMember } = await supabase
      .from('conversation_members')
      .select('profile_id, profiles(id, display_name, age_group)')
      .eq('conversation_id', conversationId)
      .neq('profile_id', currentProfile.id)
      .maybeSingle();

    if (otherMember?.profiles) {
      const other = otherMember.profiles as any;
      if (
        (currentProfile.age_group === 'below_18' && other.age_group === '18_and_above') ||
        (currentProfile.age_group === '18_and_above' && other.age_group === 'below_18')
      ) {
        throw new AppError(
          'Direct messaging between adults and minors is restricted for safety.',
          403
        );
      }

      // Check block status
      const { data: blocked } = await supabase
        .from('blocked_users')
        .select('id')
        .or(
          `and(blocker_id.eq.${currentProfile.id},blocked_id.eq.${other.id}),and(blocker_id.eq.${other.id},blocked_id.eq.${currentProfile.id})`
        )
        .limit(1);

      if (blocked && blocked.length > 0) {
        throw new AppError('Cannot send message: User is blocked.', 403);
      }
    }
  }

  // 4. Insert message
  const { data: newMsg, error: insertErr } = await supabase
    .from('messages')
    .insert({
      conversation_id: conversationId,
      sender_id: currentProfile.id,
      content,
    })
    .select(
      `
      id,
      conversation_id,
      sender_id,
      content,
      created_at,
      profiles:sender_id(id, display_name, avatar_url, role)
    `
    )
    .single();

  if (insertErr || !newMsg) {
    throw new AppError(insertErr?.message || 'Failed to send message', 500);
  }

  // 5. Update conversation updated_at and sender's last_read_at
  await Promise.all([
    supabase
      .from('conversations')
      .update({ updated_at: new Date().toISOString() })
      .eq('id', conversationId),
    supabase
      .from('conversation_members')
      .update({ last_read_at: new Date().toISOString() })
      .eq('conversation_id', conversationId)
      .eq('profile_id', currentProfile.id),
  ]);

  // 6. Generate in-app notifications for other participants
  const { data: otherMembers } = await supabase
    .from('conversation_members')
    .select('profile_id')
    .eq('conversation_id', conversationId)
    .neq('profile_id', currentProfile.id);

  if (otherMembers && otherMembers.length > 0) {
    const title =
      conv.conversation_type === 'direct'
        ? `Message from ${currentProfile.display_name}`
        : `New message in match chat`;
    const body = content.length > 80 ? `${content.substring(0, 77)}...` : content;

    const notifRows = otherMembers.map((m: any) => ({
      recipient_id: m.profile_id,
      actor_id: currentProfile.id,
      type: 'new_message',
      title,
      body,
      data: {
        conversationId,
        conversationType: conv.conversation_type,
        matchId: conv.match_id,
      },
    }));

    await supabase.from('notifications').insert(notifRows);
  }

  const senderProfile: any = Array.isArray(newMsg.profiles)
    ? newMsg.profiles[0]
    : newMsg.profiles;

  return {
    id: newMsg.id,
    conversationId: newMsg.conversation_id,
    senderId: newMsg.sender_id,
    content: newMsg.content,
    createdAt: newMsg.created_at,
    sender: {
      id: senderProfile?.id,
      displayName: senderProfile?.display_name,
      avatarUrl: senderProfile?.avatar_url,
      role: senderProfile?.role,
    },
  };
}

/**
 * Notifications Management
 */
export async function getNotifications(clerkUserId: string, unreadOnly: boolean = false) {
  const supabase = getSupabaseAdmin();
  const currentProfile = await ensureProfileForClerkUser(clerkUserId);

  let query = supabase
    .from('notifications')
    .select(
      `
      id,
      recipient_id,
      actor_id,
      type,
      title,
      body,
      data,
      is_read,
      created_at,
      actor:actor_id(id, display_name, avatar_url)
    `
    )
    .eq('recipient_id', currentProfile.id)
    .order('created_at', { ascending: false })
    .limit(50);

  if (unreadOnly) {
    query = query.eq('is_read', false);
  }

  const { data: notifications, error } = await query;
  if (error) throw new AppError(error.message, 500);

  // Get total unread count
  const { count: unreadCount, error: countErr } = await supabase
    .from('notifications')
    .select('*', { count: 'exact', head: true })
    .eq('recipient_id', currentProfile.id)
    .eq('is_read', false);

  if (countErr) throw new AppError(countErr.message, 500);

  return {
    notifications: (notifications || []).map((n: any) => ({
      id: n.id,
      recipientId: n.recipient_id,
      actorId: n.actor_id,
      actor: n.actor
        ? {
            id: n.actor.id,
            displayName: n.actor.display_name,
            avatarUrl: n.actor.avatar_url,
          }
        : null,
      type: n.type,
      title: n.title,
      body: n.body,
      data: n.data,
      isRead: n.is_read,
      createdAt: n.created_at,
    })),
    unreadCount: unreadCount || 0,
  };
}

export async function markNotificationRead(clerkUserId: string, notificationId: string) {
  const supabase = getSupabaseAdmin();
  const currentProfile = await ensureProfileForClerkUser(clerkUserId);

  const { data, error } = await supabase
    .from('notifications')
    .update({ is_read: true })
    .eq('id', notificationId)
    .eq('recipient_id', currentProfile.id)
    .select()
    .single();

  if (error) throw new AppError(error.message, 500);
  return data;
}

export async function markAllNotificationsRead(clerkUserId: string) {
  const supabase = getSupabaseAdmin();
  const currentProfile = await ensureProfileForClerkUser(clerkUserId);

  const { error } = await supabase
    .from('notifications')
    .update({ is_read: true })
    .eq('recipient_id', currentProfile.id)
    .eq('is_read', false);

  if (error) throw new AppError(error.message, 500);
  return { success: true };
}

/**
 * Safety & Moderation: User Blocking and Reporting
 */
export async function blockUser(clerkUserId: string, blockedProfileId: string) {
  const supabase = getSupabaseAdmin();
  const currentProfile = await ensureProfileForClerkUser(clerkUserId);

  if (currentProfile.id === blockedProfileId) {
    throw new AppError('You cannot block yourself', 400);
  }

  const { data: targetProfile, error: pErr } = await supabase
    .from('profiles')
    .select('id, display_name')
    .eq('id', blockedProfileId)
    .single();

  if (pErr || !targetProfile) {
    throw new AppError('User profile not found', 404);
  }

  const { error } = await supabase
    .from('blocked_users')
    .upsert(
      {
        blocker_id: currentProfile.id,
        blocked_id: blockedProfileId,
      },
      { onConflict: 'blocker_id,blocked_id' }
    );

  if (error) throw new AppError(error.message, 500);

  return {
    success: true,
    message: `User ${targetProfile.display_name} has been blocked.`,
    blockedId: blockedProfileId,
  };
}

export async function unblockUser(clerkUserId: string, blockedProfileId: string) {
  const supabase = getSupabaseAdmin();
  const currentProfile = await ensureProfileForClerkUser(clerkUserId);

  const { error } = await supabase
    .from('blocked_users')
    .delete()
    .eq('blocker_id', currentProfile.id)
    .eq('blocked_id', blockedProfileId);

  if (error) throw new AppError(error.message, 500);

  return {
    success: true,
    message: 'User has been unblocked.',
    unblockedId: blockedProfileId,
  };
}

export async function getBlockedUsers(clerkUserId: string) {
  const supabase = getSupabaseAdmin();
  const currentProfile = await ensureProfileForClerkUser(clerkUserId);

  const { data, error } = await supabase
    .from('blocked_users')
    .select(`
      id,
      blocked_id,
      created_at,
      profiles:blocked_id(id, display_name, avatar_url)
    `)
    .eq('blocker_id', currentProfile.id)
    .order('created_at', { ascending: false });

  if (error) throw new AppError(error.message, 500);

  return (data || []).map((b: any) => ({
    id: b.id,
    blockedId: b.blocked_id,
    displayName: b.profiles?.display_name || 'Unknown User',
    avatarUrl: b.profiles?.avatar_url,
    createdAt: b.created_at,
  }));
}

export async function reportUser(clerkUserId: string, input: ReportUserInput) {
  const supabase = getSupabaseAdmin();
  const currentProfile = await ensureProfileForClerkUser(clerkUserId);

  if (input.reportedProfileId && input.reportedProfileId === currentProfile.id) {
    throw new AppError('You cannot report yourself', 400);
  }

  const { data, error } = await supabase
    .from('user_reports')
    .insert({
      reporter_id: currentProfile.id,
      reported_profile_id: input.reportedProfileId || null,
      match_id: input.matchId || null,
      community_id: input.communityId || null,
      reason: input.reason,
      details: input.details || null,
      status: 'pending',
    })
    .select()
    .single();

  if (error) throw new AppError(error.message, 500);

  return {
    success: true,
    message: 'Report submitted successfully. Our moderators will review it promptly.',
    reportId: data.id,
  };
}
