import { getSupabaseAdmin } from '../config/supabase.js';
import { AppError } from '../middleware/errorHandler.js';
import { ensureProfileForClerkUser } from './onboarding.service.js';
import type {
  DiscoveryQueryInput,
  SetInstantAvailabilityInput,
  SetScheduledAvailabilityInput,
  UpdateGamesInput,
  UpdateGamingProfilesInput,
  UpdateLanguagesInput,
  UpdateProfileInput,
} from '../validators/profile.validator.js';

export async function getFullProfileByClerkId(clerkUserId: string) {
  const profile = await ensureProfileForClerkUser(clerkUserId);
  return getFullProfileById(profile.id);
}

export async function getFullProfileById(profileId: string) {
  const supabase = getSupabaseAdmin();

  // 1. Fetch base profile with area
  const { data: profile, error: profileErr } = await supabase
    .from('profiles')
    .select(
      'id, display_name, avatar_url, role, age_group, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled, created_at, areas(id, slug, name)'
    )
    .eq('id', profileId)
    .maybeSingle();

  if (profileErr) throw new AppError(profileErr.message, 500);
  if (!profile) throw new AppError('Player profile not found', 404);

  // 2. Fetch player games with game details
  const { data: playerGames, error: gamesErr } = await supabase
    .from('player_games')
    .select(
      'skill_level, playing_style, games(id, slug, name, icon_name, requires_physical_location, supports_gaming_id, game_categories(slug, name))'
    )
    .eq('profile_id', profileId);

  if (gamesErr) throw new AppError(gamesErr.message, 500);

  // 3. Fetch player languages
  const { data: playerLanguages, error: langsErr } = await supabase
    .from('player_languages')
    .select('languages(id, code, name)')
    .eq('profile_id', profileId);

  if (langsErr) throw new AppError(langsErr.message, 500);

  // 4. Fetch gaming profiles (online handles)
  const { data: gamingProfiles, error: gamingErr } = await supabase
    .from('gaming_profiles')
    .select('id, in_game_name, player_id, games(id, slug, name)')
    .eq('profile_id', profileId);

  if (gamingErr) throw new AppError(gamingErr.message, 500);

  // 5. Fetch player availability (both instant and scheduled)
  const { data: availabilityRows, error: availErr } = await supabase
    .from('player_availability')
    .select('id, availability_type, day_of_week, start_time, end_time, expires_at')
    .eq('profile_id', profileId);

  if (availErr) throw new AppError(availErr.message, 500);

  const now = new Date();
  const instantRecord = (availabilityRows ?? []).find(
    (a) =>
      a.availability_type === 'instant' &&
      a.expires_at &&
      new Date(a.expires_at) > now
  );

  const scheduledSlots = (availabilityRows ?? [])
    .filter((a) => a.availability_type === 'scheduled')
    .map((s) => ({
      id: s.id,
      dayOfWeek: s.day_of_week as number,
      startTime: (s.start_time as string)?.substring(0, 5),
      endTime: (s.end_time as string)?.substring(0, 5),
    }))
    .sort((a, b) => a.dayOfWeek - b.dayOfWeek || a.startTime.localeCompare(b.startTime));

  return {
    id: profile.id,
    displayName: profile.display_name,
    avatarUrl: profile.avatar_url,
    role: profile.role,
    ageGroup: profile.age_group,
    bio: profile.bio,
    onboardingCompleted: profile.onboarding_completed,
    accountStatus: profile.account_status,
    isDemoProfile: profile.is_demo_profile,
    isLoginEnabled: profile.is_login_enabled,
    createdAt: profile.created_at,
    area: profile.areas
      ? {
          id: (profile.areas as unknown as { id: string }).id,
          slug: (profile.areas as unknown as { slug: string }).slug,
          name: (profile.areas as unknown as { name: string }).name,
        }
      : null,
    games: (playerGames ?? []).map((pg) => {
      const g = pg.games as unknown as {
        id: string;
        slug: string;
        name: string;
        icon_name: string;
        requires_physical_location: boolean;
        supports_gaming_id: boolean;
        game_categories: { slug: string; name: string } | null;
      };
      return {
        id: g.id,
        slug: g.slug,
        name: g.name,
        iconName: g.icon_name,
        category: g.game_categories?.slug ?? 'outdoor',
        categoryName: g.game_categories?.name ?? '',
        requiresPhysicalLocation: g.requires_physical_location,
        supportsGamingId: g.supports_gaming_id,
        skillLevel: pg.skill_level,
        playingStyle: pg.playing_style,
      };
    }),
    languages: (playerLanguages ?? []).map((pl) => {
      const l = pl.languages as unknown as { id: string; code: string; name: string };
      return {
        id: l.id,
        code: l.code,
        name: l.name,
      };
    }),
    gamingProfiles: (gamingProfiles ?? []).map((gp) => {
      const g = gp.games as unknown as { id: string; slug: string; name: string };
      return {
        id: gp.id,
        gameId: g.id,
        gameSlug: g.slug,
        gameName: g.name,
        inGameName: gp.in_game_name,
        playerId: gp.player_id,
      };
    }),
    availability: {
      instant: {
        isAvailable: Boolean(instantRecord),
        expiresAt: instantRecord?.expires_at ?? null,
      },
      scheduled: scheduledSlots,
    },
  };
}

export async function updateProfile(
  clerkUserId: string,
  input: UpdateProfileInput
) {
  const profile = await ensureProfileForClerkUser(clerkUserId);
  const supabase = getSupabaseAdmin();

  // Validate area if provided
  if (input.areaId) {
    const { data: area, error: areaErr } = await supabase
      .from('areas')
      .select('id, name')
      .eq('id', input.areaId)
      .eq('is_active', true)
      .maybeSingle();

    if (areaErr) throw new AppError(areaErr.message, 500);
    if (!area) throw new AppError('Selected area is invalid or inactive.', 400);
  }

  const updates: Record<string, unknown> = {};
  if (input.displayName !== undefined) updates.display_name = input.displayName;
  if (input.bio !== undefined) updates.bio = input.bio;
  if (input.ageGroup !== undefined) updates.age_group = input.ageGroup;
  if (input.areaId !== undefined) updates.area_id = input.areaId;
  if (input.avatarUrl !== undefined) updates.avatar_url = input.avatarUrl;

  if (Object.keys(updates).length > 0) {
    const { error: updateErr } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', profile.id);

    if (updateErr) throw new AppError(updateErr.message, 500);
  }

  return getFullProfileById(profile.id);
}

export async function updateGames(
  clerkUserId: string,
  input: UpdateGamesInput
) {
  const profile = await ensureProfileForClerkUser(clerkUserId);
  const supabase = getSupabaseAdmin();

  const gameIds = input.games.map((g) => g.gameId);
  const { data: validGames, error: checkErr } = await supabase
    .from('games')
    .select('id')
    .in('id', gameIds)
    .eq('is_active', true);

  if (checkErr) throw new AppError(checkErr.message, 500);
  if (!validGames || validGames.length !== gameIds.length) {
    throw new AppError('One or more selected games are invalid.', 400);
  }

  // Replace player_games atomically
  await supabase.from('player_games').delete().eq('profile_id', profile.id);

  const { error: insertErr } = await supabase.from('player_games').insert(
    input.games.map((g) => ({
      profile_id: profile.id,
      game_id: g.gameId,
      skill_level: g.skillLevel ?? null,
      playing_style: g.playingStyle ?? null,
    }))
  );

  if (insertErr) throw new AppError(insertErr.message, 500);

  return getFullProfileById(profile.id);
}

export async function updateLanguages(
  clerkUserId: string,
  input: UpdateLanguagesInput
) {
  const profile = await ensureProfileForClerkUser(clerkUserId);
  const supabase = getSupabaseAdmin();

  const { data: validLangs, error: checkErr } = await supabase
    .from('languages')
    .select('id')
    .in('id', input.languageIds)
    .eq('is_active', true);

  if (checkErr) throw new AppError(checkErr.message, 500);
  if (!validLangs || validLangs.length !== input.languageIds.length) {
    throw new AppError('One or more selected languages are invalid.', 400);
  }

  await supabase.from('player_languages').delete().eq('profile_id', profile.id);

  const { error: insertErr } = await supabase.from('player_languages').insert(
    input.languageIds.map((languageId) => ({
      profile_id: profile.id,
      language_id: languageId,
    }))
  );

  if (insertErr) throw new AppError(insertErr.message, 500);

  return getFullProfileById(profile.id);
}

export async function updateGamingProfiles(
  clerkUserId: string,
  input: UpdateGamingProfilesInput
) {
  const profile = await ensureProfileForClerkUser(clerkUserId);
  const supabase = getSupabaseAdmin();

  if (input.gamingProfiles.length > 0) {
    const gameIds = input.gamingProfiles.map((gp) => gp.gameId);
    const { data: validGames, error: checkErr } = await supabase
      .from('games')
      .select('id, supports_gaming_id')
      .in('id', gameIds)
      .eq('is_active', true);

    if (checkErr) throw new AppError(checkErr.message, 500);
    if (!validGames || validGames.length !== gameIds.length) {
      throw new AppError('One or more games are invalid for gaming profiles.', 400);
    }
  }

  await supabase.from('gaming_profiles').delete().eq('profile_id', profile.id);

  if (input.gamingProfiles.length > 0) {
    const { error: insertErr } = await supabase.from('gaming_profiles').insert(
      input.gamingProfiles.map((gp) => ({
        profile_id: profile.id,
        game_id: gp.gameId,
        in_game_name: gp.inGameName,
        player_id: gp.playerId || null,
      }))
    );

    if (insertErr) throw new AppError(insertErr.message, 500);
  }

  return getFullProfileById(profile.id);
}

export async function setInstantAvailability(
  clerkUserId: string,
  input: SetInstantAvailabilityInput
) {
  const profile = await ensureProfileForClerkUser(clerkUserId);
  const supabase = getSupabaseAdmin();

  const expiresAt = new Date(
    Date.now() + input.durationMinutes * 60 * 1000
  ).toISOString();

  // Clear existing instant availability records
  await supabase
    .from('player_availability')
    .delete()
    .eq('profile_id', profile.id)
    .eq('availability_type', 'instant');

  // Insert fresh instant record
  const { data: created, error: insertErr } = await supabase
    .from('player_availability')
    .insert({
      profile_id: profile.id,
      availability_type: 'instant',
      expires_at: expiresAt,
    })
    .select('id, expires_at')
    .single();

  if (insertErr) throw new AppError(insertErr.message, 500);

  return {
    isAvailable: true,
    expiresAt: created.expires_at,
    durationMinutes: input.durationMinutes,
  };
}

export async function clearInstantAvailability(clerkUserId: string) {
  const profile = await ensureProfileForClerkUser(clerkUserId);
  const supabase = getSupabaseAdmin();

  const { error: delErr } = await supabase
    .from('player_availability')
    .delete()
    .eq('profile_id', profile.id)
    .eq('availability_type', 'instant');

  if (delErr) throw new AppError(delErr.message, 500);

  return { isAvailable: false, expiresAt: null };
}

export async function setScheduledAvailability(
  clerkUserId: string,
  input: SetScheduledAvailabilityInput
) {
  const profile = await ensureProfileForClerkUser(clerkUserId);
  const supabase = getSupabaseAdmin();

  // Delete existing scheduled availability
  await supabase
    .from('player_availability')
    .delete()
    .eq('profile_id', profile.id)
    .eq('availability_type', 'scheduled');

  if (input.slots.length > 0) {
    const { error: insertErr } = await supabase
      .from('player_availability')
      .insert(
        input.slots.map((s) => ({
          profile_id: profile.id,
          availability_type: 'scheduled',
          day_of_week: s.dayOfWeek,
          start_time: s.startTime,
          end_time: s.endTime,
        }))
      );

    if (insertErr) throw new AppError(insertErr.message, 500);
  }

  const { data: slots, error: fetchErr } = await supabase
    .from('player_availability')
    .select('id, day_of_week, start_time, end_time')
    .eq('profile_id', profile.id)
    .eq('availability_type', 'scheduled');

  if (fetchErr) throw new AppError(fetchErr.message, 500);

  return (slots ?? []).map((s) => ({
    id: s.id,
    dayOfWeek: s.day_of_week as number,
    startTime: (s.start_time as string)?.substring(0, 5),
    endTime: (s.end_time as string)?.substring(0, 5),
  }));
}

export async function discoverPlayers(query: DiscoveryQueryInput) {
  const supabase = getSupabaseAdmin();
  const page = query.page || 1;
  const limit = query.limit || 12;
  const offset = (page - 1) * limit;

  // If game is specified, check if it requires physical location
  let isOnlineGame = false;
  if (query.gameId) {
    const { data: g } = await supabase
      .from('games')
      .select('requires_physical_location')
      .eq('id', query.gameId)
      .maybeSingle();

    if (g && !g.requires_physical_location) {
      isOnlineGame = true;
    }
  } else if (query.category === 'online') {
    isOnlineGame = true;
  }

  // 1. Build profile IDs list if filtered by game, language, or availability
  let candidateProfileIds: string[] | null = null;

  // Filter by Game / Category / Skill / Playing Style
  if (query.gameId || query.category || query.skillLevel || query.playingStyle) {
    let pgQuery = supabase.from('player_games').select('profile_id, games!inner(category_id, game_categories!inner(slug))');

    if (query.gameId) {
      pgQuery = pgQuery.eq('game_id', query.gameId);
    }
    if (query.category) {
      pgQuery = pgQuery.eq('games.game_categories.slug', query.category);
    }
    if (query.skillLevel) {
      pgQuery = pgQuery.eq('skill_level', query.skillLevel);
    }
    if (query.playingStyle) {
      pgQuery = pgQuery.eq('playing_style', query.playingStyle);
    }

    const { data: pgData, error: pgErr } = await pgQuery;
    if (pgErr) throw new AppError(pgErr.message, 500);

    const ids = Array.from(new Set((pgData ?? []).map((r) => r.profile_id)));
    candidateProfileIds = ids;
  }

  // Filter by Language
  if (query.languageId) {
    const { data: plData, error: plErr } = await supabase
      .from('player_languages')
      .select('profile_id')
      .eq('language_id', query.languageId);

    if (plErr) throw new AppError(plErr.message, 500);

    const langProfileIds = (plData ?? []).map((r) => r.profile_id);
    if (candidateProfileIds === null) {
      candidateProfileIds = langProfileIds;
    } else {
      const langSet = new Set(langProfileIds);
      candidateProfileIds = candidateProfileIds.filter((id) => langSet.has(id));
    }
  }

  // Filter by Availability
  if (query.availability && query.availability !== 'all') {
    let availQuery = supabase.from('player_availability').select('profile_id');
    const now = new Date().toISOString();

    if (query.availability === 'instant') {
      availQuery = availQuery
        .eq('availability_type', 'instant')
        .gt('expires_at', now);
    } else if (query.availability === 'weekday') {
      availQuery = availQuery
        .eq('availability_type', 'scheduled')
        .in('day_of_week', [1, 2, 3, 4, 5]);
    } else if (query.availability === 'weekend') {
      availQuery = availQuery
        .eq('availability_type', 'scheduled')
        .in('day_of_week', [0, 6]);
    }

    const { data: avData, error: avErr } = await availQuery;
    if (avErr) throw new AppError(avErr.message, 500);

    const avProfileIds = Array.from(new Set((avData ?? []).map((r) => r.profile_id)));
    if (candidateProfileIds === null) {
      candidateProfileIds = avProfileIds;
    } else {
      const avSet = new Set(avProfileIds);
      candidateProfileIds = candidateProfileIds.filter((id) => avSet.has(id));
    }
  }

  // If filtered candidate set is empty, return 0 items early
  if (candidateProfileIds !== null && candidateProfileIds.length === 0) {
    return {
      players: [],
      pagination: {
        total: 0,
        page,
        limit,
        totalPages: 0,
      },
    };
  }

  // 2. Query profiles with pagination
  let profilesQuery = supabase
    .from('profiles')
    .select(
      'id, display_name, avatar_url, age_group, bio, is_demo_profile, is_login_enabled, areas(id, slug, name)',
      { count: 'exact' }
    )
    .eq('account_status', 'active');

  if (candidateProfileIds !== null) {
    profilesQuery = profilesQuery.in('id', candidateProfileIds);
  }

  // Physical location filter is strictly ignored for online games!
  if (!isOnlineGame && query.areaId) {
    profilesQuery = profilesQuery.eq('area_id', query.areaId);
  }

  if (query.search) {
    profilesQuery = profilesQuery.ilike('display_name', `%${query.search}%`);
  }

  // Order demo accounts consistently: demo profiles can be sorted by display_name
  profilesQuery = profilesQuery
    .order('display_name', { ascending: true })
    .range(offset, offset + limit - 1);

  const { data: profiles, count, error: countErr } = await profilesQuery;
  if (countErr) throw new AppError(countErr.message, 500);

  const total = count ?? 0;
  const totalPages = Math.ceil(total / limit);

  if (!profiles || profiles.length === 0) {
    return {
      players: [],
      pagination: {
        total,
        page,
        limit,
        totalPages,
      },
    };
  }

  const profileIds = profiles.map((p) => p.id);

  // 3. Batch fetch games, languages, and active instant availability for returned profiles
  const [gamesRes, langsRes, availRes] = await Promise.all([
    supabase
      .from('player_games')
      .select(
        'profile_id, skill_level, playing_style, games(id, slug, name, icon_name, game_categories(slug))'
      )
      .in('profile_id', profileIds),
    supabase
      .from('player_languages')
      .select('profile_id, languages(id, code, name)')
      .in('profile_id', profileIds),
    supabase
      .from('player_availability')
      .select('profile_id, expires_at')
      .eq('availability_type', 'instant')
      .gt('expires_at', new Date().toISOString())
      .in('profile_id', profileIds),
  ]);

  const gamesByProfile = new Map<string, Array<Record<string, unknown>>>();
  for (const row of gamesRes.data ?? []) {
    const arr = gamesByProfile.get(row.profile_id) ?? [];
    const g = row.games as unknown as {
      id: string;
      slug: string;
      name: string;
      icon_name: string;
      game_categories: { slug: string } | null;
    };
    arr.push({
      id: g.id,
      slug: g.slug,
      name: g.name,
      iconName: g.icon_name,
      category: g.game_categories?.slug ?? 'outdoor',
      skillLevel: row.skill_level,
      playingStyle: row.playing_style,
    });
    gamesByProfile.set(row.profile_id, arr);
  }

  const langsByProfile = new Map<string, Array<{ id: string; code: string; name: string }>>();
  for (const row of langsRes.data ?? []) {
    const arr = langsByProfile.get(row.profile_id) ?? [];
    const l = row.languages as unknown as { id: string; code: string; name: string };
    arr.push({ id: l.id, code: l.code, name: l.name });
    langsByProfile.set(row.profile_id, arr);
  }

  const instantByProfile = new Map<string, string>();
  for (const row of availRes.data ?? []) {
    if (row.expires_at) {
      instantByProfile.set(row.profile_id, row.expires_at);
    }
  }

  const players = profiles.map((p) => {
    const area = p.areas as unknown as { id: string; slug: string; name: string } | null;
    return {
      id: p.id,
      displayName: p.display_name,
      avatarUrl: p.avatar_url,
      ageGroup: p.age_group,
      bio: p.bio,
      isDemoProfile: p.is_demo_profile,
      isLoginEnabled: p.is_login_enabled,
      area: area ? { id: area.id, slug: area.slug, name: area.name } : null,
      games: gamesByProfile.get(p.id) ?? [],
      languages: langsByProfile.get(p.id) ?? [],
      instantAvailability: {
        isAvailable: instantByProfile.has(p.id),
        expiresAt: instantByProfile.get(p.id) ?? null,
      },
    };
  });

  return {
    players,
    pagination: {
      total,
      page,
      limit,
      totalPages,
    },
  };
}
