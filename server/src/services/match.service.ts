import { getSupabaseAdmin } from '../config/supabase.js';
import { AppError } from '../middleware/errorHandler.js';
import { ensureProfileForClerkUser } from './onboarding.service.js';
import type {
  CreateMatchInput,
  InvitePlayerInput,
  JoinRequestInput,
  MatchDiscoveryQueryInput,
  UpdateMatchInput,
  UpdateSessionDetailsInput,
} from '../validators/match.validator.js';

export async function getMeetingPlacesByGame(gameId?: string) {
  const supabase = getSupabaseAdmin();
  let query = supabase
    .from('meeting_places')
    .select('id, name, address, area_id, areas(id, name, slug), meeting_place_games!inner(game_id)')
    .eq('is_active', true);

  if (gameId) {
    query = query.eq('meeting_place_games.game_id', gameId);
  }

  const { data, error } = await query;
  if (error) throw new AppError(error.message, 500);

  return (data || []).map((p: any) => ({
    id: p.id,
    name: p.name,
    address: p.address,
    area: p.areas,
  }));
}

export async function createMatch(clerkUserId: string, input: CreateMatchInput) {
  const supabase = getSupabaseAdmin();
  const hostProfile = await ensureProfileForClerkUser(clerkUserId);

  // 1. Verify game exists and determine physical vs online
  const { data: game, error: gameErr } = await supabase
    .from('games')
    .select('id, name, slug, requires_physical_location, supports_gaming_id, category_id, game_categories(slug, name)')
    .eq('id', input.gameId)
    .single();

  if (gameErr || !game) {
    throw new AppError('Selected game not found', 404);
  }

  // 2. Validate physical vs online location rules
  let meetingPlaceId: string | null = null;
  if (game.requires_physical_location) {
    if (!input.meetingPlaceId) {
      throw new AppError('Meeting location is required for physical games', 400);
    }
    // Verify meeting place is valid for this game
    const { data: mpg, error: mpgErr } = await supabase
      .from('meeting_place_games')
      .select('id')
      .eq('meeting_place_id', input.meetingPlaceId)
      .eq('game_id', game.id)
      .maybeSingle();

    if (mpgErr || !mpg) {
      throw new AppError('Selected meeting place is not configured for this game', 400);
    }
    meetingPlaceId = input.meetingPlaceId;
  } else {
    // Online game strictly has NO physical meeting place
    meetingPlaceId = null;
  }

  // 3. Validate capacity and guests
  const guestCount = input.guestCount || 0;
  if (guestCount + 1 > input.totalCapacity) {
    throw new AppError(
      `Total occupied (${guestCount} guests + 1 host) exceeds total capacity of ${input.totalCapacity}`,
      400
    );
  }

  const initialStatus = guestCount + 1 >= input.totalCapacity ? 'full' : 'recruiting';

  // 4. Create match record
  const { data: newMatch, error: matchErr } = await supabase
    .from('matches')
    .insert({
      organizer_id: hostProfile.id,
      game_id: game.id,
      meeting_place_id: meetingPlaceId,
      match_date: input.matchDate,
      start_time: input.startTime,
      duration_minutes: input.durationMinutes || 60,
      total_capacity: input.totalCapacity,
      guest_count: guestCount,
      joining_method: input.joiningMethod || 'open',
      status: initialStatus,
      preferred_language_id: input.preferredLanguageId || null,
      skill_level: input.skillLevel || null,
      playing_style: input.playingStyle || null,
      additional_instructions: input.additionalInstructions || null,
      first_filled_at: initialStatus === 'full' ? new Date().toISOString() : null,
    })
    .select('id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status')
    .single();

  if (matchErr || !newMatch) {
    throw new AppError(`Failed to create match: ${matchErr?.message}`, 500);
  }

  // 5. Automatically confirm host as participant
  const { error: partErr } = await supabase.from('match_participants').insert({
    match_id: newMatch.id,
    profile_id: hostProfile.id,
    status: 'confirmed',
  });

  if (partErr) {
    console.error('Failed to add host as match participant:', partErr);
  }

  // 6. If online and sessionDetails provided, insert lobby details
  if (!game.requires_physical_location && input.sessionDetails) {
    const { roomCode, roomPassword, joiningInstructions } = input.sessionDetails;
    if (roomCode || roomPassword || joiningInstructions) {
      await supabase.from('match_session_details').insert({
        match_id: newMatch.id,
        room_code: roomCode || null,
        room_password: roomPassword || null,
        joining_instructions: joiningInstructions || null,
      });
    }
  }

  return getMatchById(newMatch.id, clerkUserId);
}

export async function discoverMatches(query: MatchDiscoveryQueryInput) {
  const supabase = getSupabaseAdmin();
  const page = query.page || 1;
  const limit = query.limit || 12;
  const from = (page - 1) * limit;
  const to = from + limit - 1;

  let dbQuery = supabase
    .from('matches')
    .select(
      `
      id,
      organizer_id,
      game_id,
      meeting_place_id,
      match_date,
      start_time,
      duration_minutes,
      total_capacity,
      guest_count,
      joining_method,
      status,
      skill_level,
      playing_style,
      additional_instructions,
      created_at,
      games!inner(id, slug, name, icon_name, requires_physical_location, supports_gaming_id, game_categories(slug, name)),
      meeting_places(id, name, address, areas(id, name, slug)),
      profiles!matches_organizer_id_fkey(id, display_name, avatar_url, role, age_group, is_demo_profile, areas(id, name, slug)),
      languages(id, code, name),
      match_participants(id, profile_id, status)
    `,
      { count: 'exact' }
    )
    .neq('joining_method', 'private'); // Private matches never appear in discovery

  // Filter status: defaults to recruiting (can view full or completed if filtered)
  if (query.status && query.status !== 'all') {
    dbQuery = dbQuery.eq('status', query.status);
  } else {
    dbQuery = dbQuery.neq('status', 'cancelled');
  }

  // Filter by category
  if (query.category) {
    const { data: catGames } = await supabase
      .from('games')
      .select('id, game_categories!inner(slug)')
      .eq('game_categories.slug', query.category);

    const gameIds = (catGames || []).map((g: any) => g.id);
    dbQuery = dbQuery.in('game_id', gameIds);
  }

  // Filter by game
  if (query.gameId) {
    dbQuery = dbQuery.eq('game_id', query.gameId);
  }

  // Filter by local area (Strictly ignored/suppressed for online games or online category)
  if (query.areaId && query.category !== 'online') {
    const { data: areaPlaces } = await supabase
      .from('meeting_places')
      .select('id')
      .eq('area_id', query.areaId);

    const placeIds = (areaPlaces || []).map((p: any) => p.id);
    dbQuery = dbQuery.in('meeting_place_id', placeIds);
  }

  // Filter by language
  if (query.languageId) {
    dbQuery = dbQuery.eq('preferred_language_id', query.languageId);
  }

  // Filter by skill level
  if (query.skillLevel) {
    dbQuery = dbQuery.eq('skill_level', query.skillLevel);
  }

  // Filter by playing style
  if (query.playingStyle) {
    dbQuery = dbQuery.eq('playing_style', query.playingStyle);
  }

  // Filter by joining method
  if (query.joiningMethod) {
    dbQuery = dbQuery.eq('joining_method', query.joiningMethod);
  }

  // Filter by date
  if (query.date) {
    const today = new Date().toISOString().split('T')[0];
    if (query.date === 'today') {
      dbQuery = dbQuery.eq('match_date', today);
    } else if (query.date === 'tomorrow') {
      const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
      dbQuery = dbQuery.eq('match_date', tomorrow);
    } else if (query.date === 'upcoming') {
      dbQuery = dbQuery.gte('match_date', today);
    } else if (/^\d{4}-\d{2}-\d{2}$/.test(query.date)) {
      dbQuery = dbQuery.eq('match_date', query.date);
    }
  }

  // Order by match date, start time
  dbQuery = dbQuery
    .order('match_date', { ascending: true })
    .order('start_time', { ascending: true })
    .range(from, to);

  const { data, count, error } = await dbQuery;
  if (error) throw new AppError(error.message, 500);

  const formattedMatches = (data || []).map((m: any) => {
    const confirmedCount = (m.match_participants || []).filter(
      (p: any) => p.status === 'confirmed'
    ).length;
    const occupied = (m.guest_count || 0) + confirmedCount;
    const remaining = Math.max(0, m.total_capacity - occupied);

    return {
      id: m.id,
      matchDate: m.match_date,
      startTime: m.start_time,
      durationMinutes: m.duration_minutes,
      totalCapacity: m.total_capacity,
      guestCount: m.guest_count,
      occupiedSlots: occupied,
      remainingSlots: remaining,
      joiningMethod: m.joining_method,
      status: m.status,
      skillLevel: m.skill_level,
      playingStyle: m.playing_style,
      additionalInstructions: m.additional_instructions,
      createdAt: m.created_at,
      game: {
        id: m.games.id,
        slug: m.games.slug,
        name: m.games.name,
        iconName: m.games.icon_name,
        requiresPhysicalLocation: m.games.requires_physical_location,
        supportsGamingId: m.games.supports_gaming_id,
        category: m.games.game_categories?.name || 'Game',
      },
      meetingPlace: m.meeting_places
        ? {
            id: m.meeting_places.id,
            name: m.meeting_places.name,
            address: m.meeting_places.address,
            area: m.meeting_places.areas?.name || 'Changanassery',
          }
        : null,
      organizer: {
        id: m.profiles.id,
        displayName: m.profiles.display_name,
        avatarUrl: m.profiles.avatar_url,
        role: m.profiles.role,
        ageGroup: m.profiles.age_group,
        isDemoProfile: m.profiles.is_demo_profile,
        area: m.profiles.areas?.name,
      },
      preferredLanguage: m.languages?.name || null,
    };
  });

  return {
    matches: formattedMatches,
    pagination: {
      page,
      limit,
      total: count || 0,
      totalPages: Math.ceil((count || 0) / limit),
    },
  };
}

export async function getMatchById(matchId: string, clerkUserId?: string) {
  const supabase = getSupabaseAdmin();

  // 1. Fetch match record with game, place, organizer, language
  const { data: match, error: matchErr } = await supabase
    .from('matches')
    .select(
      `
      id,
      organizer_id,
      game_id,
      meeting_place_id,
      match_date,
      start_time,
      duration_minutes,
      total_capacity,
      guest_count,
      joining_method,
      status,
      skill_level,
      playing_style,
      additional_instructions,
      first_filled_at,
      created_at,
      updated_at,
      games(id, slug, name, icon_name, requires_physical_location, supports_gaming_id, game_categories(slug, name)),
      meeting_places(id, name, address, areas(id, name, slug)),
      profiles!matches_organizer_id_fkey(id, display_name, avatar_url, role, age_group, bio, is_demo_profile, areas(id, name, slug)),
      languages(id, code, name)
    `
    )
    .eq('id', matchId)
    .maybeSingle();

  if (matchErr) throw new AppError(matchErr.message, 500);
  if (!match) throw new AppError('Match not found', 404);

  // 2. Fetch confirmed participants with profile info
  const { data: participants, error: partErr } = await supabase
    .from('match_participants')
    .select(
      `
      id,
      match_id,
      profile_id,
      status,
      created_at,
      profiles(id, display_name, avatar_url, role, age_group, is_demo_profile, areas(id, name, slug))
    `
    )
    .eq('match_id', matchId)
    .eq('status', 'confirmed');

  if (partErr) throw new AppError(partErr.message, 500);

  // 3. Identify viewer profile if logged in
  let viewerProfile: any = null;
  if (clerkUserId) {
    viewerProfile = await ensureProfileForClerkUser(clerkUserId);
  }

  const isOrganizer = viewerProfile ? match.organizer_id === viewerProfile.id : false;
  const isParticipant = viewerProfile
    ? (participants || []).some((p: any) => p.profile_id === viewerProfile.id)
    : false;

  // 4. Session details (strictly visible to organizer or confirmed participants only)
  let sessionDetails: any = null;
  const isOnline = !(match.games as any)?.requires_physical_location;
  if (isOnline && (isOrganizer || isParticipant)) {
    const { data: sd } = await supabase
      .from('match_session_details')
      .select('room_code, room_password, joining_instructions')
      .eq('match_id', matchId)
      .maybeSingle();

    if (sd) {
      sessionDetails = {
        roomCode: sd.room_code,
        roomPassword: sd.room_password,
        joiningInstructions: sd.joining_instructions,
      };
    }
  }

  // 5. Join requests (organizer sees all; viewer sees own)
  let joinRequests: any[] = [];
  let userJoinRequest: any = null;
  if (isOrganizer) {
    const { data: jr } = await supabase
      .from('match_join_requests')
      .select(
        `
        id,
        applicant_id,
        status,
        message,
        created_at,
        profiles(id, display_name, avatar_url, age_group, areas(id, name, slug))
      `
      )
      .eq('match_id', matchId)
      .order('created_at', { ascending: false });
    joinRequests = jr || [];
  } else if (viewerProfile) {
    const { data: myJr } = await supabase
      .from('match_join_requests')
      .select('id, status, message, created_at')
      .eq('match_id', matchId)
      .eq('applicant_id', viewerProfile.id)
      .maybeSingle();
    userJoinRequest = myJr || null;
  }

  // 6. Invitations (organizer sees all; viewer sees own)
  let invitations: any[] = [];
  let userInvitation: any = null;
  if (isOrganizer) {
    const { data: inv } = await supabase
      .from('match_invitations')
      .select(
        `
        id,
        invitee_id,
        status,
        created_at,
        profiles(id, display_name, avatar_url, age_group, areas(id, name, slug))
      `
      )
      .eq('match_id', matchId)
      .order('created_at', { ascending: false });
    invitations = inv || [];
  } else if (viewerProfile) {
    const { data: myInv } = await supabase
      .from('match_invitations')
      .select('id, status, created_at')
      .eq('match_id', matchId)
      .eq('invitee_id', viewerProfile.id)
      .maybeSingle();
    userInvitation = myInv || null;
  }

  // Capacity calculations
  const occupiedCount = (match.guest_count || 0) + (participants || []).length;
  const remainingSlots = Math.max(0, match.total_capacity - occupiedCount);

  return {
    id: match.id,
    matchDate: match.match_date,
    startTime: match.start_time,
    durationMinutes: match.duration_minutes,
    totalCapacity: match.total_capacity,
    guestCount: match.guest_count,
    occupiedSlots: occupiedCount,
    remainingSlots,
    joiningMethod: match.joining_method,
    status: match.status,
    skillLevel: match.skill_level,
    playingStyle: match.playing_style,
    additionalInstructions: match.additional_instructions,
    createdAt: match.created_at,
    game: {
      id: (match.games as any).id,
      slug: (match.games as any).slug,
      name: (match.games as any).name,
      iconName: (match.games as any).icon_name,
      requiresPhysicalLocation: (match.games as any).requires_physical_location,
      supportsGamingId: (match.games as any).supports_gaming_id,
      category: (match.games as any).game_categories?.name || 'Game',
    },
    meetingPlace: match.meeting_places
      ? {
          id: (match.meeting_places as any).id,
          name: (match.meeting_places as any).name,
          address: (match.meeting_places as any).address,
          area: (match.meeting_places as any).areas?.name || 'Changanassery',
        }
      : null,
    organizer: {
      id: (match.profiles as any).id,
      displayName: (match.profiles as any).display_name,
      avatarUrl: (match.profiles as any).avatar_url,
      role: (match.profiles as any).role,
      ageGroup: (match.profiles as any).age_group,
      bio: (match.profiles as any).bio,
      isDemoProfile: (match.profiles as any).is_demo_profile,
      area: (match.profiles as any).areas?.name,
    },
    preferredLanguage: (match.languages as any)?.name || null,
    participants: (participants || []).map((p: any) => ({
      id: p.id,
      profileId: p.profile_id,
      status: p.status,
      joinedAt: p.created_at,
      profile: {
        id: p.profiles?.id,
        displayName: p.profiles?.display_name,
        avatarUrl: p.profiles?.avatar_url,
        role: p.profiles?.role,
        ageGroup: p.profiles?.age_group,
        isDemoProfile: p.profiles?.is_demo_profile,
        area: p.profiles?.areas?.name,
      },
    })),
    sessionDetails: isOnline ? sessionDetails : null,
    hasSessionDetails: isOnline && !!sessionDetails,
    isOnline,
    userRelation: {
      isOrganizer,
      isParticipant,
      hasPendingJoinRequest: userJoinRequest?.status === 'pending',
      userJoinRequest,
      hasPendingInvitation: userInvitation?.status === 'pending',
      userInvitation,
      canJoinDirectly:
        match.joining_method === 'open' &&
        match.status === 'recruiting' &&
        remainingSlots > 0 &&
        !isOrganizer &&
        !isParticipant,
      canRequestToJoin:
        match.joining_method === 'approval' &&
        match.status === 'recruiting' &&
        remainingSlots > 0 &&
        !isOrganizer &&
        !isParticipant &&
        userJoinRequest?.status !== 'pending',
    },
    joinRequests,
    invitations,
  };
}

export async function joinMatchOpen(matchId: string, clerkUserId: string) {
  const supabase = getSupabaseAdmin();
  const playerProfile = await ensureProfileForClerkUser(clerkUserId);

  // 1. Fetch match and check status & joining method
  const { data: match, error: matchErr } = await supabase
    .from('matches')
    .select('id, joining_method, status, total_capacity, guest_count, organizer_id')
    .eq('id', matchId)
    .single();

  if (matchErr || !match) throw new AppError('Match not found', 404);

  if (match.joining_method !== 'open') {
    throw new AppError('This match requires approval or private invitation to join', 400);
  }

  if (match.status !== 'recruiting') {
    throw new AppError(`Cannot join match: status is ${match.status}`, 400);
  }

  if (match.organizer_id === playerProfile.id) {
    throw new AppError('You are the organizer of this match', 400);
  }

  // 2. Check if already confirmed
  const { data: existingParticipant } = await supabase
    .from('match_participants')
    .select('id, status')
    .eq('match_id', matchId)
    .eq('profile_id', playerProfile.id)
    .maybeSingle();

  if (existingParticipant && existingParticipant.status === 'confirmed') {
    throw new AppError('You are already a confirmed participant in this match', 400);
  }

  // 3. Execute atomic join function or transactional insert
  const { data: rpcResult, error: rpcErr } = await supabase.rpc('join_match_atomic', {
    p_match_id: matchId,
    p_profile_id: playerProfile.id,
  });

  if (rpcErr) {
    // Fallback atomic check
    const { count: currentConfirmed } = await supabase
      .from('match_participants')
      .select('id', { count: 'exact', head: true })
      .eq('match_id', matchId)
      .eq('status', 'confirmed');

    const totalOccupied = (match.guest_count || 0) + (currentConfirmed || 0);
    if (totalOccupied >= match.total_capacity) {
      throw new AppError('Match capacity has been reached', 400);
    }

    await supabase.from('match_participants').upsert(
      {
        match_id: matchId,
        profile_id: playerProfile.id,
        status: 'confirmed',
      },
      { onConflict: 'match_id, profile_id' }
    );

    if (totalOccupied + 1 >= match.total_capacity) {
      await supabase
        .from('matches')
        .update({ status: 'full', first_filled_at: new Date().toISOString() })
        .eq('id', matchId);
    }
  } else if (!rpcResult?.success) {
    throw new AppError(rpcResult?.error || 'Unable to join match', 400);
  }

  return getMatchById(matchId, clerkUserId);
}

export async function leaveMatch(matchId: string, clerkUserId: string) {
  const supabase = getSupabaseAdmin();
  const playerProfile = await ensureProfileForClerkUser(clerkUserId);

  const { data: match } = await supabase
    .from('matches')
    .select('id, organizer_id, status, total_capacity, guest_count')
    .eq('id', matchId)
    .single();

  if (!match) throw new AppError('Match not found', 404);

  if (match.organizer_id === playerProfile.id) {
    throw new AppError('Organizer cannot leave match. You can cancel the match instead.', 400);
  }

  // Remove participant
  const { error: delErr } = await supabase
    .from('match_participants')
    .delete()
    .eq('match_id', matchId)
    .eq('profile_id', playerProfile.id);

  if (delErr) throw new AppError(delErr.message, 500);

  // Check for auto-replacement promotion from waitlist
  const { autoPromoteWaitlistOnLeave } = await import('./social.service.js');
  const promotedProfileId = await autoPromoteWaitlistOnLeave(matchId);

  // If nobody was promoted from waitlist, check if status needs reverting to recruiting
  if (!promotedProfileId) {
    const { count: remainingConfirmed } = await supabase
      .from('match_participants')
      .select('id', { count: 'exact', head: true })
      .eq('match_id', matchId)
      .eq('status', 'confirmed');

    const occupied = (match.guest_count || 0) + (remainingConfirmed || 0);
    if (match.status === 'full' && occupied < match.total_capacity) {
      await supabase.from('matches').update({ status: 'recruiting' }).eq('id', matchId);
    }
  }

  return {
    success: true,
    message: 'Successfully left match',
    replacedByWaitlist: Boolean(promotedProfileId),
  };
}

export async function createJoinRequest(matchId: string, clerkUserId: string, input: JoinRequestInput) {
  const supabase = getSupabaseAdmin();
  const applicantProfile = await ensureProfileForClerkUser(clerkUserId);

  const { data: match, error: matchErr } = await supabase
    .from('matches')
    .select('id, joining_method, status, organizer_id')
    .eq('id', matchId)
    .single();

  if (matchErr || !match) throw new AppError('Match not found', 404);

  if (match.joining_method !== 'approval') {
    throw new AppError('This match does not use approval-based joining', 400);
  }

  if (match.status !== 'recruiting') {
    throw new AppError('Match is not currently accepting requests', 400);
  }

  if (match.organizer_id === applicantProfile.id) {
    throw new AppError('You are the organizer of this match', 400);
  }

  // Check existing request
  const { data: existingReq } = await supabase
    .from('match_join_requests')
    .select('id, status')
    .eq('match_id', matchId)
    .eq('applicant_id', applicantProfile.id)
    .maybeSingle();

  if (existingReq) {
    if (existingReq.status === 'pending') {
      throw new AppError('You already have a pending join request for this match', 400);
    }
    if (existingReq.status === 'accepted') {
      throw new AppError('Your join request has already been accepted', 400);
    }
  }

  const { data: request, error: reqErr } = await supabase
    .from('match_join_requests')
    .upsert(
      {
        match_id: matchId,
        applicant_id: applicantProfile.id,
        status: 'pending',
        message: input.message || null,
        created_at: new Date().toISOString(),
      },
      { onConflict: 'match_id, applicant_id' }
    )
    .select('id, match_id, applicant_id, status, message, created_at')
    .single();

  if (reqErr) throw new AppError(reqErr.message, 500);

  return request;
}

export async function respondJoinRequest(
  matchId: string,
  requestId: string,
  clerkUserId: string,
  action: 'accept' | 'reject'
) {
  const supabase = getSupabaseAdmin();
  const organizerProfile = await ensureProfileForClerkUser(clerkUserId);

  // Verify caller is match organizer
  const { data: match, error: matchErr } = await supabase
    .from('matches')
    .select('id, organizer_id, total_capacity, guest_count, status')
    .eq('id', matchId)
    .single();

  if (matchErr || !match) throw new AppError('Match not found', 404);

  if (match.organizer_id !== organizerProfile.id) {
    throw new AppError('Only the match organizer can respond to join requests', 403);
  }

  const { data: request, error: reqErr } = await supabase
    .from('match_join_requests')
    .select('id, match_id, applicant_id, status')
    .eq('id', requestId)
    .eq('match_id', matchId)
    .single();

  if (reqErr || !request) throw new AppError('Join request not found', 404);

  if (action === 'accept') {
    // Check capacity
    const { count: currentConfirmed } = await supabase
      .from('match_participants')
      .select('id', { count: 'exact', head: true })
      .eq('match_id', matchId)
      .eq('status', 'confirmed');

    const totalOccupied = (match.guest_count || 0) + (currentConfirmed || 0);
    if (totalOccupied >= match.total_capacity) {
      throw new AppError('Match capacity is full; cannot accept more players', 400);
    }

    // Add participant
    await supabase.from('match_participants').upsert(
      {
        match_id: matchId,
        profile_id: request.applicant_id,
        status: 'confirmed',
      },
      { onConflict: 'match_id, profile_id' }
    );

    // Update request
    await supabase
      .from('match_join_requests')
      .update({ status: 'accepted', responded_at: new Date().toISOString() })
      .eq('id', requestId);

    // Check if now full
    if (totalOccupied + 1 >= match.total_capacity) {
      await supabase
        .from('matches')
        .update({ status: 'full', first_filled_at: new Date().toISOString() })
        .eq('id', matchId);
    }
  } else {
    await supabase
      .from('match_join_requests')
      .update({ status: 'rejected', responded_at: new Date().toISOString() })
      .eq('id', requestId);
  }

  return { success: true, action, requestId };
}

export async function createInvitation(matchId: string, clerkUserId: string, input: InvitePlayerInput) {
  const supabase = getSupabaseAdmin();
  const organizerProfile = await ensureProfileForClerkUser(clerkUserId);

  const { data: match, error: matchErr } = await supabase
    .from('matches')
    .select('id, organizer_id, status, total_capacity, guest_count')
    .eq('id', matchId)
    .single();

  if (matchErr || !match) throw new AppError('Match not found', 404);

  if (match.organizer_id !== organizerProfile.id) {
    throw new AppError('Only the match organizer can invite players', 403);
  }

  if (match.status !== 'recruiting') {
    throw new AppError('Cannot invite players to a match that is not recruiting', 400);
  }

  // Check invitee exists
  const { data: inviteeProfile } = await supabase
    .from('profiles')
    .select('id, display_name')
    .eq('id', input.inviteeProfileId)
    .single();

  if (!inviteeProfile) throw new AppError('Invited player profile not found', 404);

  // Check not already participant
  const { data: existingPart } = await supabase
    .from('match_participants')
    .select('id')
    .eq('match_id', matchId)
    .eq('profile_id', input.inviteeProfileId)
    .eq('status', 'confirmed')
    .maybeSingle();

  if (existingPart) throw new AppError('Player is already a confirmed participant', 400);

  const { data: invitation, error: invErr } = await supabase
    .from('match_invitations')
    .upsert(
      {
        match_id: matchId,
        inviter_id: organizerProfile.id,
        invitee_id: input.inviteeProfileId,
        status: 'pending',
        created_at: new Date().toISOString(),
      },
      { onConflict: 'match_id, invitee_id' }
    )
    .select('id, match_id, inviter_id, invitee_id, status, created_at')
    .single();

  if (invErr) throw new AppError(invErr.message, 500);

  return invitation;
}

export async function respondInvitation(
  invitationId: string,
  clerkUserId: string,
  action: 'accept' | 'decline'
) {
  const supabase = getSupabaseAdmin();
  const inviteeProfile = await ensureProfileForClerkUser(clerkUserId);

  const { data: invitation, error: invErr } = await supabase
    .from('match_invitations')
    .select('id, match_id, invitee_id, status, matches(total_capacity, guest_count, status)')
    .eq('id', invitationId)
    .single();

  if (invErr || !invitation) throw new AppError('Invitation not found', 404);

  if (invitation.invitee_id !== inviteeProfile.id) {
    throw new AppError('You are not the recipient of this invitation', 403);
  }

  if (invitation.status !== 'pending') {
    throw new AppError(`Invitation has already been ${invitation.status}`, 400);
  }

  const matchData = invitation.matches as any;

  if (action === 'accept') {
    // Check capacity
    const { count: currentConfirmed } = await supabase
      .from('match_participants')
      .select('id', { count: 'exact', head: true })
      .eq('match_id', invitation.match_id)
      .eq('status', 'confirmed');

    const totalOccupied = (matchData.guest_count || 0) + (currentConfirmed || 0);
    if (totalOccupied >= matchData.total_capacity) {
      throw new AppError('Match capacity has been reached; cannot join', 400);
    }

    // Add participant
    await supabase.from('match_participants').upsert(
      {
        match_id: invitation.match_id,
        profile_id: inviteeProfile.id,
        status: 'confirmed',
      },
      { onConflict: 'match_id, profile_id' }
    );

    // Update invitation
    await supabase
      .from('match_invitations')
      .update({ status: 'accepted', responded_at: new Date().toISOString() })
      .eq('id', invitationId);

    // Update match status if full
    if (totalOccupied + 1 >= matchData.total_capacity) {
      await supabase
        .from('matches')
        .update({ status: 'full', first_filled_at: new Date().toISOString() })
        .eq('id', invitation.match_id);
    }
  } else {
    await supabase
      .from('match_invitations')
      .update({ status: 'declined', responded_at: new Date().toISOString() })
      .eq('id', invitationId);
  }

  return { success: true, action, invitationId };
}

export async function updateSessionDetails(
  matchId: string,
  clerkUserId: string,
  input: UpdateSessionDetailsInput
) {
  const supabase = getSupabaseAdmin();
  const organizerProfile = await ensureProfileForClerkUser(clerkUserId);

  const { data: match } = await supabase
    .from('matches')
    .select('id, organizer_id, games(requires_physical_location)')
    .eq('id', matchId)
    .single();

  if (!match) throw new AppError('Match not found', 404);

  if (match.organizer_id !== organizerProfile.id) {
    throw new AppError('Only the match organizer can update session details', 403);
  }

  if ((match.games as any)?.requires_physical_location) {
    throw new AppError('Online gaming session details apply only to online games', 400);
  }

  const { data: updated, error } = await supabase
    .from('match_session_details')
    .upsert(
      {
        match_id: matchId,
        room_code: input.roomCode || null,
        room_password: input.roomPassword || null,
        joining_instructions: input.joiningInstructions || null,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'match_id' }
    )
    .select('room_code, room_password, joining_instructions, updated_at')
    .single();

  if (error) throw new AppError(error.message, 500);

  return updated;
}

export async function updateMatchStatus(
  matchId: string,
  clerkUserId: string,
  status: 'cancelled' | 'completed'
) {
  const supabase = getSupabaseAdmin();
  const organizerProfile = await ensureProfileForClerkUser(clerkUserId);

  const { data: match } = await supabase
    .from('matches')
    .select('id, organizer_id, status')
    .eq('id', matchId)
    .single();

  if (!match) throw new AppError('Match not found', 404);

  if (match.organizer_id !== organizerProfile.id) {
    throw new AppError('Only the match organizer can change match status', 403);
  }

  const { error } = await supabase
    .from('matches')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', matchId);

  if (error) throw new AppError(error.message, 500);

  return { success: true, matchId, status };
}

export async function cancelMatch(matchId: string, clerkUserId: string) {
  return updateMatchStatus(matchId, clerkUserId, 'cancelled');
}

export async function completeMatch(matchId: string, clerkUserId: string) {
  return updateMatchStatus(matchId, clerkUserId, 'completed');
}

export async function getUserMatches(
  clerkUserId: string,
  type: 'organized' | 'joined' | 'invitations' | 'requests' | 'history'
) {
  const supabase = getSupabaseAdmin();
  const profile = await ensureProfileForClerkUser(clerkUserId);

  if (type === 'organized') {
    const { data, error } = await supabase
      .from('matches')
      .select(
        `
        id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status,
        games(id, slug, name, icon_name, requires_physical_location),
        meeting_places(name, areas(name)),
        match_participants(id, status)
      `
      )
      .eq('organizer_id', profile.id)
      .order('match_date', { ascending: false });

    if (error) throw new AppError(error.message, 500);
    return data || [];
  }

  if (type === 'joined') {
    const { data, error } = await supabase
      .from('match_participants')
      .select(
        `
        id, status, created_at,
        matches(
          id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, organizer_id,
          games(id, slug, name, icon_name, requires_physical_location),
          meeting_places(name, areas(name)),
          profiles!matches_organizer_id_fkey(display_name, avatar_url)
        )
      `
      )
      .eq('profile_id', profile.id)
      .eq('status', 'confirmed');

    if (error) throw new AppError(error.message, 500);
    return (data || []).map((p: any) => p.matches);
  }

  if (type === 'invitations') {
    const { data, error } = await supabase
      .from('match_invitations')
      .select(
        `
        id, status, created_at,
        matches(
          id, match_date, start_time, duration_minutes, total_capacity, joining_method, status,
          games(name, icon_name, requires_physical_location),
          meeting_places(name),
          profiles!matches_organizer_id_fkey(display_name, avatar_url)
        )
      `
      )
      .eq('invitee_id', profile.id)
      .eq('status', 'pending')
      .order('created_at', { ascending: false });

    if (error) throw new AppError(error.message, 500);
    return data || [];
  }

  if (type === 'requests') {
    const { data, error } = await supabase
      .from('match_join_requests')
      .select(
        `
        id, status, message, created_at,
        matches(
          id, match_date, start_time, duration_minutes, total_capacity, joining_method, status,
          games(name, icon_name),
          profiles!matches_organizer_id_fkey(display_name)
        )
      `
      )
      .eq('applicant_id', profile.id)
      .order('created_at', { ascending: false });

    if (error) throw new AppError(error.message, 500);
    return data || [];
  }

  // history (past matches either organized or participated)
  const today = new Date().toISOString().split('T')[0];
  const { data, error } = await supabase
    .from('matches')
    .select(
      `
      id, match_date, start_time, duration_minutes, total_capacity, guest_count, status,
      games(name, icon_name),
      meeting_places(name)
    `
    )
    .or(`organizer_id.eq.${profile.id},match_participants.profile_id.eq.${profile.id}`)
    .or(`status.in.(completed,cancelled),match_date.lt.${today}`)
    .order('match_date', { ascending: false })
    .limit(20);

  if (error) throw new AppError(error.message, 500);
  return data || [];
}
