import { getSupabaseAdmin } from '../config/supabase.js';
import { AppError } from '../middleware/errorHandler.js';
import { ensureProfileForClerkUser } from './onboarding.service.js';
import type {
  CommunityQueryInput,
  CreateCommunityInput,
} from '../validators/social.validator.js';

/**
 * ============================================================================
 * 1. FRIENDS SYSTEM
 * ============================================================================
 */

export interface FormattedFriend {
  id: string;
  friendshipId: string;
  displayName: string;
  avatarUrl: string | null;
  ageGroup: string | null;
  role: string;
  area: { id: string; name: string } | null;
  games: { id: string; name: string; iconName: string }[];
  since: string;
}

export async function getFriends(clerkUserId: string): Promise<FormattedFriend[]> {
  const supabase = getSupabaseAdmin();
  const currentProfile = await ensureProfileForClerkUser(clerkUserId);

  const { data: rows, error } = await supabase
    .from('friendships')
    .select(`
      id,
      requester_id,
      addressee_id,
      created_at,
      requester:requester_id(id, display_name, avatar_url, age_group, role, areas:area_id(id, name)),
      addressee:addressee_id(id, display_name, avatar_url, age_group, role, areas:area_id(id, name))
    `)
    .eq('status', 'accepted')
    .or(`requester_id.eq.${currentProfile.id},addressee_id.eq.${currentProfile.id}`)
    .order('created_at', { ascending: false });

  if (error) throw new AppError(error.message, 500);

  const friends: FormattedFriend[] = [];
  const friendProfileIds: string[] = [];

  for (const row of rows || []) {
    const isRequester = row.requester_id === currentProfile.id;
    const friendData: any = isRequester ? row.addressee : row.requester;
    if (!friendData) continue;

    friendProfileIds.push(friendData.id);
    friends.push({
      id: friendData.id,
      friendshipId: row.id,
      displayName: friendData.display_name,
      avatarUrl: friendData.avatar_url,
      ageGroup: friendData.age_group,
      role: friendData.role,
      area: friendData.areas ? { id: friendData.areas.id, name: friendData.areas.name } : null,
      games: [],
      since: row.created_at,
    });
  }

  // Populate games for friends
  if (friendProfileIds.length > 0) {
    const { data: playerGames } = await supabase
      .from('player_games')
      .select('profile_id, games(id, name, icon_name)')
      .in('profile_id', friendProfileIds);

    if (playerGames) {
      for (const f of friends) {
        const pgs = playerGames.filter((pg: any) => pg.profile_id === f.id);
        f.games = pgs.map((pg: any) => ({
          id: pg.games?.id,
          name: pg.games?.name,
          iconName: pg.games?.icon_name,
        }));
      }
    }
  }

  return friends;
}

export async function getFriendRequests(clerkUserId: string) {
  const supabase = getSupabaseAdmin();
  const currentProfile = await ensureProfileForClerkUser(clerkUserId);

  // Incoming pending requests
  const { data: incoming, error: inErr } = await supabase
    .from('friendships')
    .select(`
      id,
      created_at,
      requester:requester_id(id, display_name, avatar_url, age_group, areas:area_id(name))
    `)
    .eq('addressee_id', currentProfile.id)
    .eq('status', 'pending')
    .order('created_at', { ascending: false });

  if (inErr) throw new AppError(inErr.message, 500);

  // Outgoing pending requests
  const { data: outgoing, error: outErr } = await supabase
    .from('friendships')
    .select(`
      id,
      created_at,
      addressee:addressee_id(id, display_name, avatar_url, age_group, areas:area_id(name))
    `)
    .eq('requester_id', currentProfile.id)
    .eq('status', 'pending')
    .order('created_at', { ascending: false });

  if (outErr) throw new AppError(outErr.message, 500);

  return {
    incoming: (incoming || []).map((row: any) => ({
      id: row.id,
      createdAt: row.created_at,
      sender: {
        id: row.requester?.id,
        displayName: row.requester?.display_name,
        avatarUrl: row.requester?.avatar_url,
        ageGroup: row.requester?.age_group,
        area: row.requester?.areas?.name,
      },
    })),
    outgoing: (outgoing || []).map((row: any) => ({
      id: row.id,
      createdAt: row.created_at,
      recipient: {
        id: row.addressee?.id,
        displayName: row.addressee?.display_name,
        avatarUrl: row.addressee?.avatar_url,
        ageGroup: row.addressee?.age_group,
        area: row.addressee?.areas?.name,
      },
    })),
  };
}

export async function sendFriendRequest(clerkUserId: string, addresseeId: string) {
  const supabase = getSupabaseAdmin();
  const currentProfile = await ensureProfileForClerkUser(clerkUserId);

  if (currentProfile.id === addresseeId) {
    throw new AppError('You cannot send a friend request to yourself', 400);
  }

  // 1. Fetch recipient
  const { data: targetProfile, error: pErr } = await supabase
    .from('profiles')
    .select('id, display_name, age_group')
    .eq('id', addresseeId)
    .single();

  if (pErr || !targetProfile) {
    throw new AppError('Recipient profile not found', 404);
  }

  // 2. Adult-Minor Guard
  if (
    (currentProfile.age_group === 'below_18' && targetProfile.age_group === '18_and_above') ||
    (currentProfile.age_group === '18_and_above' && targetProfile.age_group === 'below_18')
  ) {
    throw new AppError(
      'Friend requests between adults and minors are restricted for safety.',
      403
    );
  }

  // 3. Blocked Check
  const { data: blockedCheck } = await supabase
    .from('blocked_users')
    .select('id')
    .or(
      `and(blocker_id.eq.${currentProfile.id},blocked_id.eq.${addresseeId}),and(blocker_id.eq.${addresseeId},blocked_id.eq.${currentProfile.id})`
    )
    .limit(1);

  if (blockedCheck && blockedCheck.length > 0) {
    throw new AppError('Unable to send friend request: One of the accounts is blocked.', 403);
  }

  // 4. Check existing friendship
  const { data: existing } = await supabase
    .from('friendships')
    .select('id, status, requester_id, addressee_id')
    .or(
      `and(requester_id.eq.${currentProfile.id},addressee_id.eq.${addresseeId}),and(requester_id.eq.${addresseeId},addressee_id.eq.${currentProfile.id})`
    )
    .limit(1)
    .maybeSingle();

  if (existing) {
    if (existing.status === 'accepted') {
      throw new AppError('You are already friends with this player', 400);
    }
    if (existing.status === 'pending') {
      if (existing.requester_id === currentProfile.id) {
        throw new AppError('Friend request is already pending', 400);
      } else {
        // Automatically accept if other user already requested!
        await supabase
          .from('friendships')
          .update({ status: 'accepted', updated_at: new Date().toISOString() })
          .eq('id', existing.id);

        return {
          success: true,
          status: 'accepted',
          message: `Mutual friend request accepted! You and ${targetProfile.display_name} are now friends.`,
        };
      }
    }

    // If declined previously, reactivate as pending
    await supabase
      .from('friendships')
      .update({
        requester_id: currentProfile.id,
        addressee_id: addresseeId,
        status: 'pending',
        updated_at: new Date().toISOString(),
      })
      .eq('id', existing.id);
  } else {
    // Insert new request
    const { error: insErr } = await supabase.from('friendships').insert({
      requester_id: currentProfile.id,
      addressee_id: addresseeId,
      status: 'pending',
    });

    if (insErr) throw new AppError(insErr.message, 500);
  }

  // 5. Send notification to addressee
  await supabase.from('notifications').insert({
    recipient_id: addresseeId,
    actor_id: currentProfile.id,
    type: 'friend_request',
    title: 'New Friend Request',
    body: `${currentProfile.display_name} sent you a friend request.`,
    data: { requesterId: currentProfile.id },
  });

  return {
    success: true,
    status: 'pending',
    message: `Friend request sent to ${targetProfile.display_name}.`,
  };
}

export async function respondFriendRequest(
  clerkUserId: string,
  friendshipId: string,
  action: 'accept' | 'decline'
) {
  const supabase = getSupabaseAdmin();
  const currentProfile = await ensureProfileForClerkUser(clerkUserId);

  // 1. Fetch friendship
  const { data: friendship, error: fErr } = await supabase
    .from('friendships')
    .select('id, requester_id, addressee_id, status, requester:requester_id(id, display_name)')
    .eq('id', friendshipId)
    .single();

  if (fErr || !friendship) {
    throw new AppError('Friend request not found', 404);
  }

  if (friendship.addressee_id !== currentProfile.id) {
    throw new AppError('Not authorized to respond to this friend request', 403);
  }

  if (friendship.status !== 'pending') {
    throw new AppError(`Friend request has already been ${friendship.status}`, 400);
  }

  // 2. Update status
  const newStatus = action === 'accept' ? 'accepted' : 'declined';
  const { error: upErr } = await supabase
    .from('friendships')
    .update({ status: newStatus, updated_at: new Date().toISOString() })
    .eq('id', friendshipId);

  if (upErr) throw new AppError(upErr.message, 500);

  // 3. Notify requester on accept
  if (action === 'accept') {
    await supabase.from('notifications').insert({
      recipient_id: friendship.requester_id,
      actor_id: currentProfile.id,
      type: 'request_accepted',
      title: 'Friend Request Accepted',
      body: `${currentProfile.display_name} accepted your friend request! You can now easily coordinate and invite each other to matches.`,
      data: { friendId: currentProfile.id },
    });
  }

  return {
    success: true,
    status: newStatus,
    message: action === 'accept' ? 'Friend request accepted!' : 'Friend request declined.',
  };
}

export async function removeFriend(clerkUserId: string, friendProfileId: string) {
  const supabase = getSupabaseAdmin();
  const currentProfile = await ensureProfileForClerkUser(clerkUserId);

  const { error } = await supabase
    .from('friendships')
    .delete()
    .or(
      `and(requester_id.eq.${currentProfile.id},addressee_id.eq.${friendProfileId}),and(requester_id.eq.${friendProfileId},addressee_id.eq.${currentProfile.id})`
    );

  if (error) throw new AppError(error.message, 500);

  return { success: true, message: 'Friend removed successfully.' };
}

export async function getFriendshipStatus(clerkUserId: string, targetProfileId: string) {
  const supabase = getSupabaseAdmin();
  const currentProfile = await ensureProfileForClerkUser(clerkUserId);

  if (currentProfile.id === targetProfileId) {
    return { status: 'self' };
  }

  const { data: row } = await supabase
    .from('friendships')
    .select('id, status, requester_id')
    .or(
      `and(requester_id.eq.${currentProfile.id},addressee_id.eq.${targetProfileId}),and(requester_id.eq.${targetProfileId},addressee_id.eq.${currentProfile.id})`
    )
    .limit(1)
    .maybeSingle();

  if (!row) return { status: 'none' };
  if (row.status === 'accepted') return { status: 'friends', friendshipId: row.id };
  if (row.status === 'pending') {
    return {
      status: row.requester_id === currentProfile.id ? 'pending_sent' : 'pending_received',
      friendshipId: row.id,
    };
  }
  return { status: 'none' };
}

/**
 * ============================================================================
 * 2. GAMING COMMUNITIES
 * ============================================================================
 */

export interface FormattedCommunity {
  id: string;
  name: string;
  description: string;
  imageUrl: string | null;
  game: {
    id: string;
    name: string;
    slug: string;
    iconName: string;
    category?: string;
  };
  creator: {
    id: string;
    displayName: string;
    avatarUrl: string | null;
  };
  memberCount: number;
  isMember?: boolean;
  role?: string | null;
  createdAt: string;
}

export async function getCommunities(
  query: CommunityQueryInput = {},
  clerkUserId?: string
): Promise<FormattedCommunity[]> {
  const supabase = getSupabaseAdmin();

  let profileId: string | null = null;
  if (clerkUserId) {
    try {
      const p = await ensureProfileForClerkUser(clerkUserId);
      profileId = p.id;
    } catch {
      // optional
    }
  }

  let dbQuery = supabase
    .from('communities')
    .select(`
      id,
      name,
      description,
      image_url,
      created_at,
      creator:creator_id(id, display_name, avatar_url),
      games(id, name, slug, icon_name, game_categories(name)),
      community_members(profile_id, role)
    `)
    .eq('is_active', true)
    .order('created_at', { ascending: false });

  if (query.gameId) {
    dbQuery = dbQuery.eq('game_id', query.gameId);
  }

  if (query.search) {
    dbQuery = dbQuery.or(`name.ilike.%${query.search}%,description.ilike.%${query.search}%`);
  }

  const { data: rows, error } = await dbQuery;
  if (error) throw new AppError(error.message, 500);

  return (rows || []).map((row: any) => {
    const members = row.community_members || [];
    const isMember = profileId ? members.some((m: any) => m.profile_id === profileId) : false;
    const myMembership = profileId ? members.find((m: any) => m.profile_id === profileId) : null;
    const game = row.games;
    const cat = Array.isArray(game?.game_categories)
      ? game.game_categories[0]
      : game?.game_categories;

    return {
      id: row.id,
      name: row.name,
      description: row.description,
      imageUrl: row.image_url,
      game: {
        id: game?.id,
        name: game?.name,
        slug: game?.slug,
        iconName: game?.icon_name,
        category: cat?.name,
      },
      creator: {
        id: row.creator?.id,
        displayName: row.creator?.display_name || 'Community Leader',
        avatarUrl: row.creator?.avatar_url,
      },
      memberCount: members.length,
      isMember,
      role: myMembership?.role || null,
      createdAt: row.created_at,
    };
  });
}

export async function getCommunityById(
  communityId: string,
  clerkUserId?: string
) {
  const supabase = getSupabaseAdmin();

  let profileId: string | null = null;
  if (clerkUserId) {
    try {
      const p = await ensureProfileForClerkUser(clerkUserId);
      profileId = p.id;
    } catch {
      // optional
    }
  }

  const { data: row, error } = await supabase
    .from('communities')
    .select(`
      id,
      name,
      description,
      image_url,
      created_at,
      creator:creator_id(id, display_name, avatar_url),
      games(id, name, slug, icon_name, requires_physical_location, game_categories(name)),
      community_members(
        id,
        profile_id,
        role,
        joined_at,
        profiles:profile_id(id, display_name, avatar_url, age_group, role)
      )
    `)
    .eq('id', communityId)
    .eq('is_active', true)
    .single();

  if (error || !row) throw new AppError('Community not found', 404);

  const members = (row.community_members || []).map((m: any) => {
    const p = Array.isArray(m.profiles) ? m.profiles[0] : m.profiles;
    return {
      id: p?.id,
      displayName: p?.display_name,
      avatarUrl: p?.avatar_url,
      role: m.role,
      joinedAt: m.joined_at,
    };
  });

  const isMember = profileId ? members.some((m: any) => m.id === profileId) : false;
  const myRole = profileId ? members.find((m: any) => m.id === profileId)?.role : null;
  const game = row.games as any;
  const cat = Array.isArray(game?.game_categories)
    ? game.game_categories[0]
    : game?.game_categories;

  const creatorObj: any = Array.isArray(row.creator) ? row.creator[0] : row.creator;

  return {
    id: row.id,
    name: row.name,
    description: row.description,
    imageUrl: row.image_url,
    game: {
      id: game?.id,
      name: game?.name,
      slug: game?.slug,
      iconName: game?.icon_name,
      requiresPhysicalLocation: game?.requires_physical_location,
      category: cat?.name,
    },
    creator: {
      id: creatorObj?.id,
      displayName: creatorObj?.display_name || 'Community Leader',
      avatarUrl: creatorObj?.avatar_url,
    },
    members,
    memberCount: members.length,
    isMember,
    role: myRole || null,
    createdAt: row.created_at,
  };
}

export async function createCommunity(
  clerkUserId: string,
  input: CreateCommunityInput
) {
  const supabase = getSupabaseAdmin();
  const currentProfile = await ensureProfileForClerkUser(clerkUserId);

  // 1. Verify game exists
  const { data: game, error: gErr } = await supabase
    .from('games')
    .select('id, name')
    .eq('id', input.gameId)
    .single();

  if (gErr || !game) throw new AppError('Selected game not found', 404);

  // 2. Insert community
  const { data: newComm, error: cErr } = await supabase
    .from('communities')
    .insert({
      name: input.name,
      description: input.description,
      game_id: input.gameId,
      creator_id: currentProfile.id,
      image_url: input.imageUrl || null,
      is_active: true,
    })
    .select()
    .single();

  if (cErr || !newComm) throw new AppError(cErr?.message || 'Failed to create community', 500);

  // 3. Add creator to community_members
  await supabase.from('community_members').insert({
    community_id: newComm.id,
    profile_id: currentProfile.id,
    role: 'creator',
  });

  // 4. Provision Community Conversation
  const { data: conv } = await supabase
    .from('conversations')
    .insert({
      conversation_type: 'community',
      community_id: newComm.id,
    })
    .select()
    .single();

  if (conv) {
    await supabase.from('conversation_members').insert({
      conversation_id: conv.id,
      profile_id: currentProfile.id,
    });
  }

  return {
    id: newComm.id,
    name: newComm.name,
    description: newComm.description,
    gameId: newComm.game_id,
    message: `Community "${newComm.name}" created successfully!`,
  };
}

export async function joinCommunity(clerkUserId: string, communityId: string) {
  const supabase = getSupabaseAdmin();
  const currentProfile = await ensureProfileForClerkUser(clerkUserId);

  // Check community exists
  const { data: comm, error: cErr } = await supabase
    .from('communities')
    .select('id, name')
    .eq('id', communityId)
    .eq('is_active', true)
    .single();

  if (cErr || !comm) throw new AppError('Community not found', 404);

  // Check already member
  const { data: existing } = await supabase
    .from('community_members')
    .select('id')
    .eq('community_id', communityId)
    .eq('profile_id', currentProfile.id)
    .maybeSingle();

  if (existing) {
    throw new AppError('You are already a member of this community', 400);
  }

  // Insert membership
  const { error: insErr } = await supabase.from('community_members').insert({
    community_id: communityId,
    profile_id: currentProfile.id,
    role: 'member',
  });

  if (insErr) throw new AppError(insErr.message, 500);

  // Also ensure added to community conversation
  const { data: conv } = await supabase
    .from('conversations')
    .select('id')
    .eq('community_id', communityId)
    .maybeSingle();

  if (conv) {
    await supabase.from('conversation_members').upsert(
      {
        conversation_id: conv.id,
        profile_id: currentProfile.id,
      },
      { onConflict: 'conversation_id,profile_id' }
    );
  }

  return {
    success: true,
    message: `Welcome to ${comm.name}!`,
  };
}

export async function leaveCommunity(clerkUserId: string, communityId: string) {
  const supabase = getSupabaseAdmin();
  const currentProfile = await ensureProfileForClerkUser(clerkUserId);

  const { data: membership } = await supabase
    .from('community_members')
    .select('id, role')
    .eq('community_id', communityId)
    .eq('profile_id', currentProfile.id)
    .maybeSingle();

  if (!membership) {
    throw new AppError('You are not a member of this community', 400);
  }

  if (membership.role === 'creator') {
    // If creator, check if other members exist
    const { count } = await supabase
      .from('community_members')
      .select('id', { count: 'exact', head: true })
      .eq('community_id', communityId);

    if (count && count > 1) {
      throw new AppError(
        'Community creators cannot leave while other members are present. Transfer ownership first.',
        400
      );
    }
  }

  // Delete membership
  await supabase
    .from('community_members')
    .delete()
    .eq('community_id', communityId)
    .eq('profile_id', currentProfile.id);

  // Remove from conversation
  const { data: conv } = await supabase
    .from('conversations')
    .select('id')
    .eq('community_id', communityId)
    .maybeSingle();

  if (conv) {
    await supabase
      .from('conversation_members')
      .delete()
      .eq('conversation_id', conv.id)
      .eq('profile_id', currentProfile.id);
  }

  return { success: true, message: 'You have left the community.' };
}

export async function getCommunityConversation(clerkUserId: string, communityId: string) {
  const supabase = getSupabaseAdmin();
  const currentProfile = await ensureProfileForClerkUser(clerkUserId);

  // Verify user is member
  const { data: isMember } = await supabase
    .from('community_members')
    .select('id')
    .eq('community_id', communityId)
    .eq('profile_id', currentProfile.id)
    .maybeSingle();

  if (!isMember) {
    throw new AppError('You must join this community to access its conversation', 403);
  }

  // Find or create conversation
  let { data: conv } = await supabase
    .from('conversations')
    .select('id, conversation_type, community_id')
    .eq('community_id', communityId)
    .maybeSingle();

  if (!conv) {
    const { data: created, error: crErr } = await supabase
      .from('conversations')
      .insert({
        conversation_type: 'community',
        community_id: communityId,
      })
      .select()
      .single();

    if (crErr || !created) throw new AppError('Failed to initialize community chat', 500);
    conv = created;
  }

  if (!conv) {
    throw new AppError('Unable to access community chat', 500);
  }

  // Ensure user is in conversation_members
  await supabase.from('conversation_members').upsert(
    {
      conversation_id: conv.id,
      profile_id: currentProfile.id,
    },
    { onConflict: 'conversation_id,profile_id' }
  );

  return conv;
}

/**
 * ============================================================================
 * 3. MATCH WAITLISTS & REPLACEMENT WORKFLOW
 * ============================================================================
 */

export interface FormattedWaitlistEntry {
  id: string;
  matchId: string;
  profileId: string;
  position: number;
  status: string;
  displayName: string;
  avatarUrl: string | null;
  ageGroup: string | null;
  createdAt: string;
}

export async function joinMatchWaitlist(clerkUserId: string, matchId: string) {
  const supabase = getSupabaseAdmin();
  const currentProfile = await ensureProfileForClerkUser(clerkUserId);

  // 1. Verify match
  const { data: match, error: mErr } = await supabase
    .from('matches')
    .select('id, organizer_id, status, total_capacity')
    .eq('id', matchId)
    .single();

  if (mErr || !match) throw new AppError('Match not found', 404);

  if (match.organizer_id === currentProfile.id) {
    throw new AppError('The match organizer cannot join the waitlist', 400);
  }

  // 2. Check if already confirmed participant
  const { data: participant } = await supabase
    .from('match_participants')
    .select('id')
    .eq('match_id', matchId)
    .eq('profile_id', currentProfile.id)
    .eq('status', 'confirmed')
    .maybeSingle();

  if (participant) {
    throw new AppError('You are already a confirmed player in this match', 400);
  }

  // 3. Check if already on waitlist
  const { data: existingWaitlist } = await supabase
    .from('match_waitlists')
    .select('id, status, position')
    .eq('match_id', matchId)
    .eq('profile_id', currentProfile.id)
    .maybeSingle();

  if (existingWaitlist && existingWaitlist.status === 'waiting') {
    throw new AppError(
      `You are already on the waitlist at position #${existingWaitlist.position}`,
      400
    );
  }

  // 4. Calculate next position
  const { data: maxPosData } = await supabase
    .from('match_waitlists')
    .select('position')
    .eq('match_id', matchId)
    .eq('status', 'waiting')
    .order('position', { ascending: false })
    .limit(1)
    .maybeSingle();

  const nextPos = (maxPosData?.position || 0) + 1;

  // 5. Insert waitlist record
  const { data: entry, error: insErr } = await supabase
    .from('match_waitlists')
    .upsert(
      {
        match_id: matchId,
        profile_id: currentProfile.id,
        position: nextPos,
        status: 'waiting',
      },
      { onConflict: 'match_id,profile_id' }
    )
    .select()
    .single();

  if (insErr || !entry) throw new AppError(insErr?.message || 'Failed to join waitlist', 500);

  // 6. Notify match organizer
  await supabase.from('notifications').insert({
    recipient_id: match.organizer_id,
    actor_id: currentProfile.id,
    type: 'system',
    title: 'Player Joined Waitlist',
    body: `${currentProfile.display_name} joined the waiting list at position #${nextPos}.`,
    data: { matchId, waitlistPosition: nextPos },
  });

  return {
    success: true,
    position: nextPos,
    message: `You have joined the waitlist at position #${nextPos}. If a spot opens up, you will be notified or promoted automatically.`,
  };
}

export async function leaveMatchWaitlist(clerkUserId: string, matchId: string) {
  const supabase = getSupabaseAdmin();
  const currentProfile = await ensureProfileForClerkUser(clerkUserId);

  const { error } = await supabase
    .from('match_waitlists')
    .update({ status: 'left', updated_at: new Date().toISOString() })
    .eq('match_id', matchId)
    .eq('profile_id', currentProfile.id);

  if (error) throw new AppError(error.message, 500);

  return { success: true, message: 'You have left the match waiting list.' };
}

export async function getMatchWaitlist(
  matchId: string,
  clerkUserId?: string
): Promise<{ waitlist: FormattedWaitlistEntry[]; userPosition: number | null }> {
  const supabase = getSupabaseAdmin();

  let profileId: string | null = null;
  if (clerkUserId) {
    try {
      const p = await ensureProfileForClerkUser(clerkUserId);
      profileId = p.id;
    } catch {
      // optional
    }
  }

  const { data: rows, error } = await supabase
    .from('match_waitlists')
    .select(`
      id,
      match_id,
      profile_id,
      position,
      status,
      created_at,
      profiles:profile_id(id, display_name, avatar_url, age_group)
    `)
    .eq('match_id', matchId)
    .eq('status', 'waiting')
    .order('position', { ascending: true });

  if (error) throw new AppError(error.message, 500);

  let userPosition: number | null = null;
  const waitlist: FormattedWaitlistEntry[] = (rows || []).map((r: any) => {
    const p = Array.isArray(r.profiles) ? r.profiles[0] : r.profiles;
    if (profileId && r.profile_id === profileId) {
      userPosition = r.position;
    }
    return {
      id: r.id,
      matchId: r.match_id,
      profileId: r.profile_id,
      position: r.position,
      status: r.status,
      displayName: p?.display_name || 'Player',
      avatarUrl: p?.avatar_url,
      ageGroup: p?.age_group,
      createdAt: r.created_at,
    };
  });

  return { waitlist, userPosition };
}

export async function promoteWaitlistPlayer(
  clerkUserId: string,
  matchId: string,
  waitlistProfileId: string
) {
  const supabase = getSupabaseAdmin();
  const currentProfile = await ensureProfileForClerkUser(clerkUserId);

  // 1. Verify organizer
  const { data: match, error: mErr } = await supabase
    .from('matches')
    .select('id, organizer_id, total_capacity, status')
    .eq('id', matchId)
    .single();

  if (mErr || !match) throw new AppError('Match not found', 404);

  if (match.organizer_id !== currentProfile.id) {
    throw new AppError('Only the match organizer can promote waitlist players', 403);
  }

  // 2. Execute atomic waitlist promotion function
  const { data: promoRes, error: promoErr } = await supabase.rpc(
    'promote_from_waitlist_atomic',
    {
      p_match_id: matchId,
      p_profile_id: waitlistProfileId,
    }
  );

  if (promoErr) throw new AppError(promoErr.message, 500);
  if (promoRes && promoRes.success === false) {
    throw new AppError(promoRes.error || 'Unable to promote player from waitlist', 400);
  }

  // 3. Notify promoted player
  await supabase.from('notifications').insert({
    recipient_id: waitlistProfileId,
    actor_id: currentProfile.id,
    type: 'request_accepted',
    title: 'You Have Been Promoted to Player!',
    body: `A slot opened up and the organizer has confirmed you for the match.`,
    data: { matchId },
  });

  return {
    success: true,
    message: 'Player successfully promoted from waitlist to confirmed participant.',
    occupied: promoRes.occupied,
    capacity: promoRes.capacity,
  };
}

/**
 * Hook to automatically promote top waitlist player when a confirmed participant leaves
 */
export async function autoPromoteWaitlistOnLeave(matchId: string) {
  const supabase = getSupabaseAdmin();

  // Find next waiting player in queue
  const { data: nextCandidate } = await supabase
    .from('match_waitlists')
    .select('profile_id, position')
    .eq('match_id', matchId)
    .eq('status', 'waiting')
    .order('position', { ascending: true })
    .limit(1)
    .maybeSingle();

  if (!nextCandidate) return null;

  // Attempt atomic promotion
  const { data: res } = await supabase.rpc('promote_from_waitlist_atomic', {
    p_match_id: matchId,
    p_profile_id: nextCandidate.profile_id,
  });

  if (res && res.success) {
    // Notify promoted player
    await supabase.from('notifications').insert({
      recipient_id: nextCandidate.profile_id,
      type: 'request_accepted',
      title: 'Waitlist Promotion: You Are In!',
      body: `A confirmed player left the match and you have been automatically promoted into the match!`,
      data: { matchId },
    });
    return nextCandidate.profile_id;
  }

  return null;
}
