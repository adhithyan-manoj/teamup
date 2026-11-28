import { getSupabaseAdmin } from '../config/supabase.js';
import { AppError } from '../middleware/errorHandler.js';
import { ensureProfileForClerkUser } from './onboarding.service.js';
import {
  evaluateCandidateCompatibility,
  type CandidateProfileContext,
  type MatchmakingResult,
  type MatchTargetContext,
} from '../algorithms/matchmaking.engine.js';

let cachedProximityMap: Map<string, number> | null = null;

export async function getProximityMap(): Promise<Map<string, number>> {
  if (cachedProximityMap) return cachedProximityMap;

  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('area_proximity')
    .select('area_id_1, area_id_2, proximity_score');

  const map = new Map<string, number>();
  if (!error && data) {
    for (const row of data) {
      map.set(`${row.area_id_1}_${row.area_id_2}`, Number(row.proximity_score));
      map.set(`${row.area_id_2}_${row.area_id_1}`, Number(row.proximity_score));
    }
  }
  cachedProximityMap = map;
  return map;
}

export async function getCandidatesForMatch(
  matchId: string,
  clerkUserId: string,
  limit = 10
) {
  const supabase = getSupabaseAdmin();
  const viewerProfile = await ensureProfileForClerkUser(clerkUserId);
  const proximityMap = await getProximityMap();

  // 1. Fetch match details
  const { data: match, error: matchErr } = await supabase
    .from('matches')
    .select(
      `
      id,
      game_id,
      organizer_id,
      meeting_place_id,
      match_date,
      start_time,
      duration_minutes,
      total_capacity,
      guest_count,
      status,
      skill_level,
      playing_style,
      preferred_language_id,
      games(id, slug, name, requires_physical_location, supports_gaming_id),
      meeting_places(id, name, area_id, areas(id, name, slug)),
      profiles!matches_organizer_id_fkey(id, display_name)
    `
    )
    .eq('id', matchId)
    .single();

  if (matchErr || !match) throw new AppError('Match not found', 404);

  const game = match.games as any;
  const place = match.meeting_places as any;
  const isPhysical = game.requires_physical_location;

  // 2. Fetch already confirmed participants to exclude
  const { data: participants } = await supabase
    .from('match_participants')
    .select('profile_id')
    .eq('match_id', matchId)
    .eq('status', 'confirmed');

  const excludedProfileIds = new Set<string>();
  excludedProfileIds.add(match.organizer_id);
  (participants || []).forEach((p) => excludedProfileIds.add(p.profile_id));

  // Also exclude viewer if looking for candidates
  excludedProfileIds.add(viewerProfile.id);

  // 3. Fetch organizer languages
  const { data: hostLanguages } = await supabase
    .from('player_languages')
    .select('language_id')
    .eq('profile_id', match.organizer_id);

  const hostLanguageIds = (hostLanguages || []).map((l) => l.language_id);

  // 4. Retrieve candidate profiles who play this game
  const { data: candidateGameRows, error: candErr } = await supabase
    .from('player_games')
    .select(
      `
      skill_level,
      playing_style,
      profiles!inner(
        id,
        display_name,
        avatar_url,
        role,
        age_group,
        is_demo_profile,
        account_status,
        area_id,
        areas(id, name, slug)
      )
    `
    )
    .eq('game_id', match.game_id)
    .eq('profiles.account_status', 'active');

  if (candErr) throw new AppError(candErr.message, 500);

  // Filter out excluded IDs
  const validCandidates = (candidateGameRows || []).filter(
    (row: any) => !excludedProfileIds.has(row.profiles.id)
  );

  if (validCandidates.length === 0) {
    return [];
  }

  const candidateIds = validCandidates.map((c: any) => c.profiles.id);

  // 5. Batch fetch languages for candidates
  const { data: allLanguages } = await supabase
    .from('player_languages')
    .select('profile_id, language_id, languages(id, name)')
    .in('profile_id', candidateIds);

  const candidateLangMap = new Map<
    string,
    { ids: string[]; names: string[] }
  >();
  for (const l of allLanguages || []) {
    const entry = candidateLangMap.get(l.profile_id) || { ids: [], names: [] };
    entry.ids.push(l.language_id);
    if ((l.languages as any)?.name) entry.names.push((l.languages as any).name);
    candidateLangMap.set(l.profile_id, entry);
  }

  // 6. Batch fetch availability for candidates
  const { data: allAvail } = await supabase
    .from('player_availability')
    .select('profile_id, availability_type, day_of_week, start_time, end_time, expires_at')
    .in('profile_id', candidateIds);

  const candidateAvailMap = new Map<
    string,
    {
      instant: boolean;
      expiresAt: string | null;
      slots: { dayOfWeek: number; startTime: string; endTime: string }[];
    }
  >();

  const now = new Date();
  for (const a of allAvail || []) {
    const entry = candidateAvailMap.get(a.profile_id) || {
      instant: false,
      expiresAt: null,
      slots: [],
    };
    if (a.availability_type === 'instant') {
      if (a.expires_at && new Date(a.expires_at) > now) {
        entry.instant = true;
        entry.expiresAt = a.expires_at;
      }
    } else if (a.availability_type === 'scheduled' && a.day_of_week !== null) {
      entry.slots.push({
        dayOfWeek: a.day_of_week,
        startTime: a.start_time,
        endTime: a.end_time,
      });
    }
    candidateAvailMap.set(a.profile_id, entry);
  }

  // 7. Construct target context
  const targetDayOfWeek = match.match_date
    ? new Date(match.match_date).getDay()
    : undefined;

  const targetContext: MatchTargetContext = {
    isPhysical,
    gameSlug: game.slug,
    matchDate: match.match_date,
    dayOfWeek: targetDayOfWeek,
    startTime: match.start_time,
    durationMinutes: match.duration_minutes,
    areaId: isPhysical && place ? place.area_id : null,
    targetLanguageId: match.preferred_language_id,
    targetSkillLevel: match.skill_level as any,
    targetPlayingStyle: match.playing_style as any,
    hostLanguageIds,
  };

  // 8. Score each candidate
  const scoredCandidates = validCandidates.map((cand: any) => {
    const prof = cand.profiles;
    const langs = candidateLangMap.get(prof.id) || { ids: [], names: [] };
    const avail = candidateAvailMap.get(prof.id) || {
      instant: false,
      expiresAt: null,
      slots: [],
    };

    const candContext: CandidateProfileContext = {
      id: prof.id,
      displayName: prof.display_name,
      avatarUrl: prof.avatar_url,
      role: prof.role,
      ageGroup: prof.age_group,
      isDemoProfile: prof.is_demo_profile,
      areaId: prof.area_id,
      areaName: prof.areas?.name,
      skillLevel: cand.skill_level,
      playingStyle: cand.playing_style,
      languageIds: langs.ids,
      languageNames: langs.names,
      instantAvailable: avail.instant,
      instantExpiresAt: avail.expiresAt,
      scheduledSlots: avail.slots,
    };

    const result: MatchmakingResult = evaluateCandidateCompatibility(
      targetContext,
      candContext,
      proximityMap
    );

    return {
      candidate: {
        id: prof.id,
        displayName: prof.display_name,
        avatarUrl: prof.avatar_url,
        ageGroup: prof.age_group,
        isDemoProfile: prof.is_demo_profile,
        area: prof.areas?.name || null,
        skillLevel: cand.skill_level,
        playingStyle: cand.playing_style,
        languages: langs.names,
        instantAvailable: avail.instant,
      },
      compatibilityScore: result.compatibilityScore,
      factors: result.factors,
      reasons: result.reasons,
    };
  });

  // 9. Sort by compatibility score descending
  scoredCandidates.sort((a, b) => b.compatibilityScore - a.compatibilityScore);

  return scoredCandidates.slice(0, limit);
}

export async function getPersonalizedRecommendations(
  clerkUserId: string,
  categoryFilter?: string
) {
  const supabase = getSupabaseAdmin();
  const user = await ensureProfileForClerkUser(clerkUserId);
  const proximityMap = await getProximityMap();

  // 1. Fetch user's games
  const { data: userGames } = await supabase
    .from('player_games')
    .select('game_id, skill_level, playing_style, games(id, slug, name, requires_physical_location, category_id, game_categories(slug))')
    .eq('profile_id', user.id);

  const userGameIds = (userGames || []).map((g) => g.game_id);
  const userGameMap = new Map<string, any>();
  (userGames || []).forEach((g: any) => userGameMap.set(g.game_id, g));

  // 2. Fetch user's languages
  const { data: userLangs } = await supabase
    .from('player_languages')
    .select('language_id, languages(name)')
    .eq('profile_id', user.id);

  const userLangIds = (userLangs || []).map((l) => l.language_id);
  const userLangNames = (userLangs || []).map((l: any) => l.languages?.name).filter(Boolean);

  // 3. Fetch user's availability
  const { data: userAvail } = await supabase
    .from('player_availability')
    .select('availability_type, day_of_week, start_time, end_time, expires_at')
    .eq('profile_id', user.id);

  let userInstant = false;
  const userSlots: { dayOfWeek: number; startTime: string; endTime: string }[] = [];
  const now = new Date();

  for (const a of userAvail || []) {
    if (a.availability_type === 'instant' && a.expires_at && new Date(a.expires_at) > now) {
      userInstant = true;
    } else if (a.availability_type === 'scheduled' && a.day_of_week !== null) {
      userSlots.push({
        dayOfWeek: a.day_of_week,
        startTime: a.start_time,
        endTime: a.end_time,
      });
    }
  }

  // --- PART A: Recommended Matches ---
  let matchQuery = supabase
    .from('matches')
    .select(
      `
      id,
      organizer_id,
      game_id,
      match_date,
      start_time,
      duration_minutes,
      total_capacity,
      guest_count,
      joining_method,
      status,
      skill_level,
      playing_style,
      preferred_language_id,
      games!inner(id, slug, name, icon_name, requires_physical_location, game_categories(slug, name)),
      meeting_places(id, name, address, area_id, areas(id, name, slug)),
      profiles!matches_organizer_id_fkey(id, display_name, avatar_url, areas(name)),
      languages(name),
      match_participants(profile_id, status)
    `
    )
    .neq('organizer_id', user.id)
    .neq('joining_method', 'private')
    .eq('status', 'recruiting');

  if (categoryFilter && categoryFilter !== 'for_you') {
    const { data: catGames } = await supabase
      .from('games')
      .select('id, game_categories!inner(slug)')
      .eq('game_categories.slug', categoryFilter);

    const gameIds = (catGames || []).map((g: any) => g.id);
    matchQuery = matchQuery.in('game_id', gameIds);
  }

  const { data: upcomingMatches } = await matchQuery
    .order('match_date', { ascending: true })
    .limit(30);

  const scoredMatches = (upcomingMatches || [])
    .filter((m: any) => {
      // Exclude if user is already confirmed
      const isJoined = (m.match_participants || []).some(
        (p: any) => p.profile_id === user.id && p.status === 'confirmed'
      );
      return !isJoined;
    })
    .map((m: any) => {
      const g = m.games as any;
      const isPhysical = g.requires_physical_location;
      const place = m.meeting_places as any;
      const userGameEntry = userGameMap.get(m.game_id);

      const targetContext: MatchTargetContext = {
        isPhysical,
        gameSlug: g.slug,
        matchDate: m.match_date,
        dayOfWeek: m.match_date ? new Date(m.match_date).getDay() : undefined,
        startTime: m.start_time,
        durationMinutes: m.duration_minutes,
        areaId: isPhysical && place ? place.area_id : null,
        targetLanguageId: m.preferred_language_id,
        targetSkillLevel: m.skill_level,
        targetPlayingStyle: m.playing_style,
        hostLanguageIds: userLangIds,
      };

      const userAsCandidate: CandidateProfileContext = {
        id: user.id,
        displayName: user.display_name,
        role: user.role,
        ageGroup: user.age_group,
        isDemoProfile: (user as any).is_demo_profile ?? false,
        areaId: user.area_id,
        skillLevel: userGameEntry?.skill_level || null,
        playingStyle: userGameEntry?.playing_style || null,
        languageIds: userLangIds,
        languageNames: userLangNames,
        instantAvailable: userInstant,
        scheduledSlots: userSlots,
      };

      const result = evaluateCandidateCompatibility(
        targetContext,
        userAsCandidate,
        proximityMap
      );

      // Boost score if user has game in preferences (+15%)
      const gameBonus = userGameEntry ? 15 : 0;
      const finalScore = Math.min(100, result.compatibilityScore + gameBonus);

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
        game: {
          id: g.id,
          slug: g.slug,
          name: g.name,
          category:
            g.game_categories?.name ||
            (isPhysical ? 'Outdoor Sports' : 'Online Multiplayer'),
          requiresPhysicalLocation: isPhysical,
        },
        meetingPlace: place
          ? {
              name: place.name,
              area: place.areas?.name,
            }
          : null,
        organizer: {
          id: m.profiles.id,
          displayName: m.profiles.display_name,
          avatarUrl: m.profiles.avatar_url,
          area: m.profiles.areas?.name,
        },
        compatibilityScore: finalScore,
        reasons: result.reasons,
      };
    });

  scoredMatches.sort((a, b) => b.compatibilityScore - a.compatibilityScore);

  // --- PART B: Recommended Players ---
  let playerQuery = supabase
    .from('profiles')
    .select(
      `
      id,
      display_name,
      avatar_url,
      role,
      age_group,
      is_demo_profile,
      area_id,
      areas(id, name, slug),
      player_games!inner(
        game_id,
        skill_level,
        playing_style,
        games(id, slug, name, requires_physical_location, game_categories(slug))
      )
    `
    )
    .neq('id', user.id)
    .eq('account_status', 'active');

  if (categoryFilter && categoryFilter !== 'for_you') {
    const { data: catGames } = await supabase
      .from('games')
      .select('id, game_categories!inner(slug)')
      .eq('game_categories.slug', categoryFilter);

    const catGameIds = (catGames || []).map((g: any) => g.id);
    playerQuery = playerQuery.in('player_games.game_id', catGameIds);
  } else if (userGameIds.length > 0) {
    playerQuery = playerQuery.in('player_games.game_id', userGameIds);
  }

  const { data: candidateProfiles } = await playerQuery.limit(30);

  // Unique players
  const uniqueCandidateMap = new Map<string, any>();
  for (const c of candidateProfiles || []) {
    if (!uniqueCandidateMap.has(c.id)) {
      uniqueCandidateMap.set(c.id, c);
    }
  }

  const candidateIdList = Array.from(uniqueCandidateMap.keys());

  // Batch fetch availability & languages for candidates
  const { data: candAvail } = await supabase
    .from('player_availability')
    .select('profile_id, availability_type, day_of_week, start_time, end_time, expires_at')
    .in('profile_id', candidateIdList);

  const { data: candLangs } = await supabase
    .from('player_languages')
    .select('profile_id, language_id, languages(name)')
    .in('profile_id', candidateIdList);

  const candAvailMap = new Map<string, any>();
  for (const a of candAvail || []) {
    const entry = candAvailMap.get(a.profile_id) || {
      instant: false,
      slots: [],
    };
    if (a.availability_type === 'instant' && a.expires_at && new Date(a.expires_at) > now) {
      entry.instant = true;
    } else if (a.availability_type === 'scheduled' && a.day_of_week !== null) {
      entry.slots.push({
        dayOfWeek: a.day_of_week,
        startTime: a.start_time,
        endTime: a.end_time,
      });
    }
    candAvailMap.set(a.profile_id, entry);
  }

  const candLangMap = new Map<string, { ids: string[]; names: string[] }>();
  for (const l of candLangs || []) {
    const entry = candLangMap.get(l.profile_id) || { ids: [], names: [] };
    entry.ids.push(l.language_id);
    if ((l.languages as any)?.name) entry.names.push((l.languages as any).name);
    candLangMap.set(l.profile_id, entry);
  }

  const scoredPlayers = Array.from(uniqueCandidateMap.values()).map((p: any) => {
    const pAvail = candAvailMap.get(p.id) || { instant: false, slots: [] };
    const pLangs = candLangMap.get(p.id) || { ids: [], names: [] };
    const pGame = p.player_games?.[0];
    const isPhysical = pGame?.games?.requires_physical_location ?? true;

    const targetContext: MatchTargetContext = {
      isPhysical,
      gameSlug: pGame?.games?.slug || '',
      areaId: user.area_id,
      hostLanguageIds: userLangIds,
      targetSkillLevel: userGameMap.get(pGame?.game_id)?.skill_level,
      targetPlayingStyle: userGameMap.get(pGame?.game_id)?.playing_style,
    };

    const candContext: CandidateProfileContext = {
      id: p.id,
      displayName: p.display_name,
      role: p.role,
      ageGroup: p.age_group,
      isDemoProfile: p.is_demo_profile,
      areaId: p.area_id,
      areaName: p.areas?.name,
      skillLevel: pGame?.skill_level,
      playingStyle: pGame?.playing_style,
      languageIds: pLangs.ids,
      languageNames: pLangs.names,
      instantAvailable: pAvail.instant,
      scheduledSlots: pAvail.slots,
    };

    const result = evaluateCandidateCompatibility(
      targetContext,
      candContext,
      proximityMap
    );

    return {
      id: p.id,
      displayName: p.display_name,
      avatarUrl: p.avatar_url,
      ageGroup: p.age_group,
      isDemoProfile: p.is_demo_profile,
      area: p.areas?.name || null,
      topGame: pGame?.games?.name || 'Multi-game',
      skillLevel: pGame?.skill_level || null,
      playingStyle: pGame?.playing_style || null,
      languages: pLangs.names,
      instantAvailable: pAvail.instant,
      compatibilityScore: result.compatibilityScore,
      reasons: result.reasons,
    };
  });

  scoredPlayers.sort((a, b) => b.compatibilityScore - a.compatibilityScore);

  return {
    recommendedMatches: scoredMatches.slice(0, 6),
    recommendedPlayers: scoredPlayers.slice(0, 6),
  };
}
