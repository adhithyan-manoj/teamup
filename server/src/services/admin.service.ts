import { getSupabaseAdmin } from '../config/supabase.js';
import { AppError } from '../middleware/errorHandler.js';

export async function checkAdminStatus(clerkUserId: string) {
  const supabase = getSupabaseAdmin();
  const { data: profile } = await supabase
    .from('profiles')
    .select('id, display_name, role, account_status')
    .eq('clerk_user_id', clerkUserId)
    .single();

  if (!profile) {
    return { isAdmin: false, role: 'player', profileId: null };
  }

  return {
    isAdmin: profile.role === 'admin' && profile.account_status === 'active',
    role: profile.role,
    profileId: profile.id,
    displayName: profile.display_name,
  };
}

/**
 * Compute live database-driven platform analytics.
 */
export async function getPlatformAnalytics() {
  const supabase = getSupabaseAdmin();

  const [
    profilesRes,
    matchesRes,
    communitiesRes,
    reportsRes,
    areasRes,
    gamesRes,
    playerGamesRes,
  ] = await Promise.all([
    supabase
      .from('profiles')
      .select('id, role, age_group, account_status, is_demo_profile, area_id'),
    supabase
      .from('matches')
      .select(
        'id, game_id, status, total_capacity, guest_count, match_participants(status)'
      ),
    supabase.from('communities').select('id, is_active'),
    supabase.from('user_reports').select('id, status'),
    supabase.from('areas').select('id, name, slug').eq('is_active', true),
    supabase
      .from('games')
      .select('id, name, slug, is_active, game_categories(name, slug)'),
    supabase.from('player_games').select('game_id'),
  ]);

  const profiles = profilesRes.data || [];
  const matches = matchesRes.data || [];
  const communities = communitiesRes.data || [];
  const reports = reportsRes.data || [];
  const areas = areasRes.data || [];
  const games = gamesRes.data || [];
  const playerGames = playerGamesRes.data || [];

  // User stats
  const totalUsers = profiles.length;
  const activeUsers = profiles.filter((p) => p.account_status === 'active').length;
  const suspendedUsers = profiles.filter((p) => p.account_status === 'suspended').length;
  const minorUsers = profiles.filter((p) => p.age_group === 'below_18').length;
  const realUsers = profiles.filter((p) => !p.is_demo_profile).length;

  // Match stats & fill rate
  const totalMatches = matches.length;
  const openMatches = matches.filter((m) => m.status === 'open').length;
  const fullMatches = matches.filter((m) => m.status === 'full').length;
  const completedMatches = matches.filter((m) => m.status === 'completed').length;
  const cancelledMatches = matches.filter((m) => m.status === 'cancelled').length;

  let totalCapacitySum = 0;
  let totalOccupiedSum = 0;
  for (const m of matches) {
    if (m.status === 'cancelled') continue;
    const confirmed =
      (m.match_participants as any[])?.filter((p) => p.status === 'confirmed')
        .length || 0;
    const occupied = Math.min(
      m.total_capacity,
      1 + (m.guest_count || 0) + confirmed
    );
    totalCapacitySum += m.total_capacity;
    totalOccupiedSum += occupied;
  }
  const averageFillRate =
    totalCapacitySum > 0
      ? Math.round((totalOccupiedSum / totalCapacitySum) * 100)
      : 0;

  // Area activity distribution (Changanassery localities)
  const areaDistribution = areas.map((area) => ({
    id: area.id,
    name: area.name,
    slug: area.slug,
    playerCount: profiles.filter((p) => p.area_id === area.id).length,
  }));

  // Popular games by player & match count
  const gameStats = games
    .map((g: any) => {
      const playersCount = playerGames.filter((pg) => pg.game_id === g.id).length;
      const matchesCount = matches.filter((m) => m.game_id === g.id).length;
      return {
        id: g.id,
        name: g.name,
        category: g.game_categories?.name || 'Other',
        playersCount,
        matchesCount,
        isActive: g.is_active,
      };
    })
    .sort((a, b) => b.playersCount + b.matchesCount - (a.playersCount + a.matchesCount));

  return {
    users: {
      total: totalUsers,
      active: activeUsers,
      suspended: suspendedUsers,
      minors: minorUsers,
      realAccounts: realUsers,
      demoAccounts: totalUsers - realUsers,
    },
    matches: {
      total: totalMatches,
      open: openMatches,
      full: fullMatches,
      completed: completedMatches,
      cancelled: cancelledMatches,
      averageFillRate,
    },
    communities: {
      total: communities.length,
      active: communities.filter((c) => c.is_active).length,
    },
    reports: {
      total: reports.length,
      pending: reports.filter((r) => r.status === 'pending').length,
      reviewed: reports.filter((r) => r.status === 'reviewed').length,
      dismissed: reports.filter((r) => r.status === 'dismissed').length,
    },
    areaDistribution,
    topGames: gameStats.slice(0, 8),
  };
}

/**
 * List users for admin moderation.
 */
export async function listUsers(
  search = '',
  statusFilter = 'all',
  page = 1,
  limit = 20
) {
  const supabase = getSupabaseAdmin();
  let query = supabase
    .from('profiles')
    .select(
      `
      id,
      display_name,
      avatar_url,
      role,
      age_group,
      account_status,
      is_demo_profile,
      onboarding_completed,
      created_at,
      areas(name)
    `,
      { count: 'exact' }
    )
    .order('created_at', { ascending: false });

  if (search.trim()) {
    query = query.ilike('display_name', `%${search.trim()}%`);
  }
  if (statusFilter !== 'all') {
    query = query.eq('account_status', statusFilter);
  }

  const from = (page - 1) * limit;
  const to = from + limit - 1;
  const { data, count, error } = await query.range(from, to);

  if (error) throw new AppError(error.message, 500);

  return {
    users: (data || []).map((u: any) => ({
      id: u.id,
      displayName: u.display_name,
      avatarUrl: u.avatar_url,
      role: u.role,
      ageGroup: u.age_group,
      accountStatus: u.account_status,
      isDemoProfile: u.is_demo_profile,
      onboardingCompleted: u.onboarding_completed,
      areaName: u.areas?.name || 'Not set',
      createdAt: u.created_at,
    })),
    pagination: {
      page,
      limit,
      total: count || 0,
      totalPages: Math.ceil((count || 0) / limit) || 1,
    },
  };
}

export async function updateUserStatus(
  targetProfileId: string,
  accountStatus: 'active' | 'suspended' | 'deactivated',
  adminProfileId: string
) {
  if (targetProfileId === adminProfileId) {
    throw new AppError('Administrators cannot suspend or deactivate their own account', 400);
  }

  const supabase = getSupabaseAdmin();
  const { data: target } = await supabase
    .from('profiles')
    .select('id, role')
    .eq('id', targetProfileId)
    .single();

  if (!target) throw new AppError('User profile not found', 404);
  if (target.role === 'admin' && accountStatus !== 'active') {
    throw new AppError('Cannot suspend another administrator account', 403);
  }

  const { error } = await supabase
    .from('profiles')
    .update({ account_status: accountStatus, updated_at: new Date().toISOString() })
    .eq('id', targetProfileId);

  if (error) throw new AppError(error.message, 500);

  return { success: true, profileId: targetProfileId, accountStatus };
}

/**
 * Games CRUD
 */
export async function listGamesAdmin() {
  const supabase = getSupabaseAdmin();
  const [gamesRes, categoriesRes] = await Promise.all([
    supabase
      .from('games')
      .select(
        'id, slug, name, category_id, description, icon_name, default_players, requires_physical_location, supports_gaming_id, is_active, game_categories(id, name, slug)'
      )
      .order('name'),
    supabase.from('game_categories').select('id, name, slug').order('name'),
  ]);

  if (gamesRes.error) throw new AppError(gamesRes.error.message, 500);

  return {
    games: (gamesRes.data || []).map((g: any) => ({
      id: g.id,
      slug: g.slug,
      name: g.name,
      categoryId: g.category_id,
      categoryName: g.game_categories?.name || 'Other',
      categorySlug: g.game_categories?.slug || 'outdoor',
      description: g.description,
      iconName: g.icon_name,
      defaultMaxPlayers: g.default_players,
      requiresPhysicalLocation: g.requires_physical_location,
      supportsGamingId: g.supports_gaming_id,
      isActive: g.is_active,
    })),
    categories: categoriesRes.data || [],
  };
}

export async function createGameAdmin(payload: {
  name: string;
  slug: string;
  categoryId: string;
  description?: string;
  iconName?: string;
  defaultMaxPlayers: number;
  requiresPhysicalLocation: boolean;
  supportsGamingId?: boolean;
  isActive?: boolean;
}) {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('games')
    .insert({
      name: payload.name,
      slug: payload.slug,
      category_id: payload.categoryId,
      description: payload.description || '',
      icon_name: payload.iconName || 'gamepad-2',
      default_players: payload.defaultMaxPlayers,
      requires_physical_location: payload.requiresPhysicalLocation,
      supports_gaming_id: payload.supportsGamingId ?? !payload.requiresPhysicalLocation,
      is_active: payload.isActive ?? true,
    })
    .select('id, name, slug')
    .single();

  if (error) throw new AppError(error.message, 400);
  return data;
}

export async function updateGameAdmin(
  gameId: string,
  payload: Record<string, any>
) {
  const supabase = getSupabaseAdmin();
  const updateData: Record<string, any> = {};
  if (payload.name !== undefined) updateData.name = payload.name;
  if (payload.slug !== undefined) updateData.slug = payload.slug;
  if (payload.categoryId !== undefined) updateData.category_id = payload.categoryId;
  if (payload.description !== undefined) updateData.description = payload.description;
  if (payload.iconName !== undefined) updateData.icon_name = payload.iconName;
  if (payload.defaultMaxPlayers !== undefined)
    updateData.default_players = payload.defaultMaxPlayers;
  if (payload.requiresPhysicalLocation !== undefined)
    updateData.requires_physical_location = payload.requiresPhysicalLocation;
  if (payload.supportsGamingId !== undefined)
    updateData.supports_gaming_id = payload.supportsGamingId;
  if (payload.isActive !== undefined) updateData.is_active = payload.isActive;

  const { data, error } = await supabase
    .from('games')
    .update(updateData)
    .eq('id', gameId)
    .select('id, name, is_active')
    .single();

  if (error) throw new AppError(error.message, 400);
  return data;
}

/**
 * Areas & Meeting Places CRUD
 */
export async function listMeetingPlacesAdmin() {
  const supabase = getSupabaseAdmin();
  const [placesRes, areasRes] = await Promise.all([
    supabase
      .from('meeting_places')
      .select(
        `
        id,
        name,
        area_id,
        place_type,
        address,
        description,
        is_active,
        areas(id, name, slug),
        meeting_place_games(game_id, games(id, name))
      `
      )
      .order('name'),
    supabase.from('areas').select('id, name, slug, is_active').order('name'),
  ]);

  if (placesRes.error) throw new AppError(placesRes.error.message, 500);

  return {
    meetingPlaces: (placesRes.data || []).map((mp: any) => ({
      id: mp.id,
      name: mp.name,
      areaId: mp.area_id,
      areaName: mp.areas?.name || 'Changanassery',
      placeType: mp.place_type,
      address: mp.address,
      description: mp.description,
      isActive: mp.is_active,
      compatibleGames: (mp.meeting_place_games || [])
        .map((mpg: any) => mpg.games)
        .filter(Boolean),
    })),
    areas: areasRes.data || [],
  };
}

export async function createMeetingPlaceAdmin(payload: {
  name: string;
  areaId: string;
  placeType: string;
  address?: string;
  description?: string;
  isActive?: boolean;
  compatibleGameIds?: string[];
}) {
  const supabase = getSupabaseAdmin();

  // Verify area is an approved Changanassery locality
  const { data: area } = await supabase
    .from('areas')
    .select('id, name, slug')
    .eq('id', payload.areaId)
    .single();

  if (!area || area.slug.includes('fathimapuram')) {
    throw new AppError('Invalid or unapproved Changanassery locality', 400);
  }

  const { data: place, error } = await supabase
    .from('meeting_places')
    .insert({
      name: payload.name,
      area_id: payload.areaId,
      place_type: payload.placeType,
      address: payload.address || '',
      description: payload.description || '',
      is_active: payload.isActive ?? true,
    })
    .select('id, name')
    .single();

  if (error || !place) throw new AppError(error?.message || 'Failed to create place', 400);

  if (payload.compatibleGameIds && payload.compatibleGameIds.length > 0) {
    await supabase.from('meeting_place_games').insert(
      payload.compatibleGameIds.map((gId) => ({
        meeting_place_id: place.id,
        game_id: gId,
      }))
    );
  }

  return place;
}

export async function updateMeetingPlaceAdmin(
  placeId: string,
  payload: Record<string, any>
) {
  const supabase = getSupabaseAdmin();
  const updateData: Record<string, any> = { updated_at: new Date().toISOString() };

  if (payload.name !== undefined) updateData.name = payload.name;
  if (payload.areaId !== undefined) updateData.area_id = payload.areaId;
  if (payload.placeType !== undefined) updateData.place_type = payload.placeType;
  if (payload.address !== undefined) updateData.address = payload.address;
  if (payload.description !== undefined) updateData.description = payload.description;
  if (payload.isActive !== undefined) updateData.is_active = payload.isActive;

  const { data, error } = await supabase
    .from('meeting_places')
    .update(updateData)
    .eq('id', placeId)
    .select('id, name, is_active')
    .single();

  if (error) throw new AppError(error.message, 400);

  if (Array.isArray(payload.compatibleGameIds)) {
    await supabase
      .from('meeting_place_games')
      .delete()
      .eq('meeting_place_id', placeId);
    if (payload.compatibleGameIds.length > 0) {
      await supabase.from('meeting_place_games').insert(
        payload.compatibleGameIds.map((gId: string) => ({
          meeting_place_id: placeId,
          game_id: gId,
        }))
      );
    }
  }

  return data;
}

/**
 * Reports Moderation
 */
export async function listReportsAdmin(statusFilter = 'all') {
  const supabase = getSupabaseAdmin();
  let query = supabase
    .from('user_reports')
    .select(
      `
      id,
      reason,
      details,
      status,
      admin_notes,
      created_at,
      updated_at,
      reporter:profiles!user_reports_reporter_id_fkey(id, display_name),
      reported_profile:profiles!user_reports_reported_profile_id_fkey(id, display_name, account_status),
      match:matches(id, match_date, status, games(name)),
      community:communities(id, name)
    `
    )
    .order('created_at', { ascending: false });

  if (statusFilter !== 'all') {
    query = query.eq('status', statusFilter);
  }

  const { data, error } = await query;
  if (error) throw new AppError(error.message, 500);

  return (data || []).map((r: any) => ({
    id: r.id,
    reason: r.reason,
    details: r.details,
    status: r.status,
    adminNotes: r.admin_notes,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
    reporter: r.reporter,
    reportedProfile: r.reported_profile,
    match: r.match
      ? {
          id: r.match.id,
          gameName: r.match.games?.name || 'Match',
          matchDate: r.match.match_date,
          status: r.match.status,
        }
      : null,
    community: r.community,
  }));
}

export async function resolveReportAdmin(
  reportId: string,
  status: 'pending' | 'reviewed' | 'dismissed',
  adminNotes?: string
) {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('user_reports')
    .update({
      status,
      admin_notes: adminNotes ?? null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', reportId)
    .select('id, status, admin_notes')
    .single();

  if (error || !data) throw new AppError('Report not found or update failed', 404);
  return data;
}

/**
 * Match & Community Moderation
 */
export async function listMatchesAdmin(limit = 30) {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('matches')
    .select(
      `
      id,
      match_date,
      start_time,
      total_capacity,
      guest_count,
      status,
      games(name),
      meeting_places(name, areas(name)),
      organizer:profiles!matches_organizer_id_fkey(id, display_name),
      match_participants(status)
    `
    )
    .order('match_date', { ascending: false })
    .limit(limit);

  if (error) throw new AppError(error.message, 500);

  return (data || []).map((m: any) => {
    const confirmed =
      (m.match_participants as any[])?.filter((p) => p.status === 'confirmed')
        .length || 0;
    return {
      id: m.id,
      gameName: m.games?.name || 'Match',
      matchDate: m.match_date,
      startTime: m.start_time,
      locationName: m.meeting_places?.name || 'Online Lobby',
      areaName: m.meeting_places?.areas?.name || 'Online',
      organizerName: m.organizer?.display_name || 'Organizer',
      totalCapacity: m.total_capacity,
      occupied: Math.min(m.total_capacity, 1 + (m.guest_count || 0) + confirmed),
      status: m.status,
    };
  });
}

export async function cancelMatchAdmin(matchId: string) {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('matches')
    .update({ status: 'cancelled', updated_at: new Date().toISOString() })
    .eq('id', matchId)
    .select('id, status')
    .single();

  if (error || !data) throw new AppError('Match not found', 404);
  return data;
}

export async function listCommunitiesAdmin() {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('communities')
    .select(
      `
      id,
      name,
      description,
      is_active,
      created_at,
      games(name),
      creator:profiles!communities_creator_id_fkey(display_name),
      community_members(id)
    `
    )
    .order('created_at', { ascending: false });

  if (error) throw new AppError(error.message, 500);

  return (data || []).map((c: any) => ({
    id: c.id,
    name: c.name,
    description: c.description,
    isActive: c.is_active,
    gameName: c.games?.name || 'Community',
    creatorName: c.creator?.display_name || 'Creator',
    memberCount: (c.community_members || []).length,
    createdAt: c.created_at,
  }));
}

export async function toggleCommunityAdmin(communityId: string, isActive: boolean) {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('communities')
    .update({ is_active: isActive, updated_at: new Date().toISOString() })
    .eq('id', communityId)
    .select('id, is_active')
    .single();

  if (error || !data) throw new AppError('Community not found', 404);
  return data;
}
