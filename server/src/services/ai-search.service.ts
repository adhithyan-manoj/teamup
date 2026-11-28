import { GoogleGenAI, Type } from '@google/genai';
import { env, isGeminiConfigured } from '../config/env.js';
import { getSupabaseAdmin } from '../config/supabase.js';
import { AppError } from '../middleware/errorHandler.js';
import {
  evaluateCandidateCompatibility,
  type CandidateProfileContext,
  type MatchTargetContext,
} from '../algorithms/matchmaking.engine.js';
import { getProximityMap } from './matchmaking.service.js';

export interface ExtractedSearchFilters {
  gameName: string | null;
  gameSlug: string | null;
  gameCategory: 'outdoor' | 'indoor' | 'online' | null;
  areaName: string | null;
  areaSlug: string | null;
  skillLevel: 'beginner' | 'intermediate' | 'advanced' | null;
  playingStyle: 'casual' | 'competitive' | 'both' | null;
  timePreference: 'now' | 'morning' | 'afternoon' | 'evening' | 'night' | null;
  dayPreference: string | null;
  languageName: string | null;
  target: 'players' | 'matches' | 'both';
  intentSummary: string;
}

export interface AISearchResult {
  query: string;
  source: 'gemini_ai' | 'local_parser';
  modelUsed?: string;
  extractedFilters: ExtractedSearchFilters;
  summary: string;
  players: {
    id: string;
    displayName: string;
    avatarUrl: string | null;
    areaName: string | null;
    skillLevel: string | null;
    playingStyle: string | null;
    isDemoProfile: boolean;
    compatibilityScore: number;
    reasons: string[];
    games: {
      name: string;
      skillLevel: string | null;
      isFavorite: boolean;
    }[];
  }[];
  matches: {
    id: string;
    gameName: string;
    category: string;
    matchDate: string;
    startTime: string;
    durationMinutes: number;
    locationName: string;
    areaName: string;
    totalCapacity: number;
    occupiedCount: number;
    availablePositions: number;
    skillLevel: string | null;
    organizerName: string;
    status: string;
  }[];
}

// Canonical database reference sets
const APPROVED_AREAS = [
  { name: 'Changanassery Town', slug: 'changanassery-town', aliases: ['changanassery', 'town', 'changanacherry'] },
  { name: 'Perunna', slug: 'perunna', aliases: ['perunna', 'perunna east', 'perunna west'] },
  { name: 'Vazhappally', slug: 'vazhappally', aliases: ['vazhappally', 'vazhapally'] },
  { name: 'Kurisummoodu', slug: 'kurisummoodu', aliases: ['kurisummoodu', 'kurisumoodu', 'kurishumoodu'] },
];

const CANONICAL_GAMES = [
  { name: 'Football', slug: 'football', category: 'outdoor', aliases: ['soccer', 'footy', 'sevens', 'futsal'] },
  { name: 'Cricket', slug: 'cricket', category: 'outdoor', aliases: ['cricket', 'box cricket', 'leather ball', 'tennis ball'] },
  { name: 'Basketball', slug: 'basketball', category: 'outdoor', aliases: ['hoops', 'bball', 'basketball'] },
  { name: 'Volleyball', slug: 'volleyball', category: 'outdoor', aliases: ['volleyball', 'volley'] },
  { name: 'Tennis', slug: 'tennis', category: 'outdoor', aliases: ['tennis', 'lawn tennis'] },
  { name: 'Badminton', slug: 'badminton', category: 'indoor', aliases: ['shuttle', 'badminton'] },
  { name: 'Table tennis', slug: 'table-tennis', category: 'indoor', aliases: ['table tennis', 'ping pong', 'tt'] },
  { name: 'Chess', slug: 'chess', category: 'indoor', aliases: ['chess'] },
  { name: 'Carrom', slug: 'carrom', category: 'indoor', aliases: ['carrom', 'carroms'] },
  { name: 'Pool', slug: 'pool', category: 'indoor', aliases: ['pool', 'billiards', 'snooker'] },
  { name: 'PUBG / BGMI', slug: 'pubg-bgmi', category: 'online', aliases: ['pubg', 'bgmi', 'battlegrounds'] },
  { name: 'Free Fire', slug: 'free-fire', category: 'online', aliases: ['free fire', 'freefire', 'ff'] },
  { name: 'Valorant', slug: 'valorant', category: 'online', aliases: ['val', 'valorant', 'val team'] },
  { name: 'Minecraft', slug: 'minecraft', category: 'online', aliases: ['minecraft', 'mc'] },
  { name: 'Fortnite', slug: 'fortnite', category: 'online', aliases: ['fortnite', 'fn'] },
];

const CANONICAL_LANGUAGES = [
  { name: 'Malayalam', aliases: ['malayalam', 'mallu', 'kerala'] },
  { name: 'English', aliases: ['english'] },
  { name: 'Hindi', aliases: ['hindi'] },
  { name: 'Tamil', aliases: ['tamil'] },
  { name: 'Arabic', aliases: ['arabic'] },
];

/**
 * Fallback rule-based natural language parser when Gemini API key is not configured or in offline mode.
 */
export function parseQueryWithRules(prompt: string): ExtractedSearchFilters {
  const lower = prompt.toLowerCase();

  // 1. Detect Game
  let detectedGame: typeof CANONICAL_GAMES[0] | null = null;
  for (const game of CANONICAL_GAMES) {
    if (lower.includes(game.name.toLowerCase()) || game.aliases.some((alias) => lower.includes(alias))) {
      detectedGame = game;
      break;
    }
  }

  // 2. Detect Category (fallback if no specific game found)
  let detectedCategory: 'outdoor' | 'indoor' | 'online' | null = detectedGame
    ? (detectedGame.category as 'outdoor' | 'indoor' | 'online')
    : null;
  if (!detectedCategory) {
    if (lower.includes('online') || lower.includes('multiplayer') || lower.includes('pc') || lower.includes('mobile')) {
      detectedCategory = 'online';
    } else if (lower.includes('outdoor') || lower.includes('turf') || lower.includes('ground')) {
      detectedCategory = 'outdoor';
    } else if (lower.includes('indoor') || lower.includes('court') || lower.includes('board')) {
      detectedCategory = 'indoor';
    }
  }

  // 3. Detect Area (Strictly Changanassery: Town, Perunna, Vazhappally, Kurisummoodu. Never Fathimapuram)
  let detectedArea: typeof APPROVED_AREAS[0] | null = null;
  // If game is online, location is not applicable
  if (detectedCategory !== 'online') {
    for (const area of APPROVED_AREAS) {
      if (lower.includes(area.name.toLowerCase()) || area.aliases.some((alias) => lower.includes(alias))) {
        detectedArea = area;
        break;
      }
    }
  }

  // 4. Detect Skill Level
  let detectedSkill: 'beginner' | 'intermediate' | 'advanced' | null = null;
  if (lower.includes('beginner') || lower.includes('novice') || lower.includes('starter') || lower.includes('basic')) {
    detectedSkill = 'beginner';
  } else if (lower.includes('advanced') || lower.includes('expert') || lower.includes('pro') || lower.includes('semi-pro')) {
    detectedSkill = 'advanced';
  } else if (lower.includes('intermediate') || lower.includes('medium') || lower.includes('decent')) {
    detectedSkill = 'intermediate';
  }

  // 5. Detect Playing Style
  let detectedStyle: 'casual' | 'competitive' | 'both' | null = null;
  if (lower.includes('casual') || lower.includes('fun') || lower.includes('friendly') || lower.includes('chill')) {
    detectedStyle = 'casual';
  } else if (lower.includes('competitive') || lower.includes('ranked') || lower.includes('tournament') || lower.includes('serious')) {
    detectedStyle = 'competitive';
  }

  // 6. Detect Time Preference
  let detectedTime: 'now' | 'morning' | 'afternoon' | 'evening' | 'night' | null = null;
  if (/\b(now|right now|instant|available now)\b/i.test(lower)) {
    detectedTime = 'now';
  } else if (/\b(night|tonight)\b/i.test(lower)) {
    detectedTime = 'night';
  } else if (/\b(evening|sunset|pm|p\.m\.)\b/i.test(lower)) {
    detectedTime = 'evening';
  } else if (/\b(afternoon)\b/i.test(lower)) {
    detectedTime = 'afternoon';
  } else if (/\b(morning|am|a\.m\.)\b/i.test(lower)) {
    detectedTime = 'morning';
  }

  // 7. Detect Language
  let detectedLanguage: string | null = null;
  for (const lang of CANONICAL_LANGUAGES) {
    if (lower.includes(lang.name.toLowerCase()) || lang.aliases.some((alias) => lower.includes(alias))) {
      detectedLanguage = lang.name;
      break;
    }
  }

  // 8. Detect Search Target (players vs matches vs both)
  let detectedTarget: 'players' | 'matches' | 'both' = 'both';
  if (lower.includes('player') || lower.includes('someone') || lower.includes('teammate') || lower.includes('partner') || lower.includes('buddy')) {
    detectedTarget = lower.includes('match') || lower.includes('game') ? 'both' : 'players';
  } else if (lower.includes('match') || lower.includes('tournament') || lower.includes('room') || lower.includes('slot')) {
    detectedTarget = 'matches';
  }

  // Construct readable summary
  const summaryParts: string[] = [];
  if (detectedSkill) summaryParts.push(`${detectedSkill}`);
  if (detectedStyle) summaryParts.push(`${detectedStyle}`);
  summaryParts.push(detectedGame ? detectedGame.name : (detectedCategory ? `${detectedCategory} games` : 'players'));
  if (detectedArea) summaryParts.push(`in ${detectedArea.name}`);
  if (detectedTime) summaryParts.push(`(${detectedTime})`);
  if (detectedLanguage) summaryParts.push(`speaking ${detectedLanguage}`);

  return {
    gameName: detectedGame ? detectedGame.name : null,
    gameSlug: detectedGame ? detectedGame.slug : null,
    gameCategory: detectedCategory,
    areaName: detectedArea ? detectedArea.name : null,
    areaSlug: detectedArea ? detectedArea.slug : null,
    skillLevel: detectedSkill,
    playingStyle: detectedStyle,
    timePreference: detectedTime,
    dayPreference: null,
    languageName: detectedLanguage,
    target: detectedTarget,
    intentSummary: `Looking for ${summaryParts.join(' ')}`,
  };
}

/**
 * Structured filter extraction via Google Gemini API using official @google/genai SDK.
 */
export async function extractFiltersWithGemini(prompt: string): Promise<ExtractedSearchFilters> {
  if (!isGeminiConfigured()) {
    return parseQueryWithRules(prompt);
  }

  try {
    const ai = new GoogleGenAI({ apiKey: env.geminiApiKey });

    const systemInstruction = `You are the AI Matchmaking Assistant for "TeamUp" in Changanassery, Kerala.
Your sole job is to analyze the user's natural language search query and extract structured matchmaking criteria into strict JSON.

Platform Rules & Allowed Entities:
1. Approved Games: Football, Cricket, Basketball, Volleyball, Tennis, Badminton, Table tennis, Chess, Carrom, Pool, PUBG / BGMI, Free Fire, Valorant, Minecraft, Fortnite.
2. Approved Categories: outdoor, indoor, online.
3. Geographical Constraints for Physical Games:
   - ONLY Changanassery, Kerala locations: "Changanassery Town", "Perunna", "Vazhappally", "Kurisummoodu".
   - "Fathimapuram" is STRICTLY EXCLUDED. Never return Fathimapuram.
   - For Online Multiplayer games (PUBG / BGMI, Free Fire, Valorant, Minecraft, Fortnite), geographical area is NOT APPLICABLE and must be null.
4. Allowed Skill Levels: beginner, intermediate, advanced, or null.
5. Allowed Playing Styles: casual, competitive, both, or null.
6. Allowed Time Preferences: now, morning, afternoon, evening, night, or null.
7. Allowed Languages: Malayalam, English, Hindi, Tamil, Arabic, or null.
8. Allowed Targets: "players", "matches", or "both".

Return strict JSON only matching the schema.`;

    const response = await ai.models.generateContent({
      model: env.geminiModel,
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            gameName: { type: Type.STRING, description: 'Matched approved game name or null' },
            gameCategory: { type: Type.STRING, enum: ['outdoor', 'indoor', 'online'], description: 'Category of game or null' },
            areaName: { type: Type.STRING, enum: ['Changanassery Town', 'Perunna', 'Vazhappally', 'Kurisummoodu'], description: 'Approved Changanassery locality for physical sports, or null' },
            skillLevel: { type: Type.STRING, enum: ['beginner', 'intermediate', 'advanced'], description: 'Requested skill level or null' },
            playingStyle: { type: Type.STRING, enum: ['casual', 'competitive', 'both'], description: 'Requested style or null' },
            timePreference: { type: Type.STRING, enum: ['now', 'morning', 'afternoon', 'evening', 'night'], description: 'Time preference or null' },
            languageName: { type: Type.STRING, description: 'Spoken language or null' },
            target: { type: Type.STRING, enum: ['players', 'matches', 'both'], description: 'Search target' },
            intentSummary: { type: Type.STRING, description: 'Short 1-sentence summary of what the user is looking for' },
          },
          required: ['target', 'intentSummary'],
        },
      },
    });

    const text = response.text;
    if (!text) {
      return parseQueryWithRules(prompt);
    }

    const parsed = JSON.parse(text);

    // Validate and map to canonical slugs
    const game = CANONICAL_GAMES.find(
      (g) => g.name.toLowerCase() === (parsed.gameName || '').toLowerCase()
    );
    const area = APPROVED_AREAS.find(
      (a) => a.name.toLowerCase() === (parsed.areaName || '').toLowerCase()
    );

    return {
      gameName: game ? game.name : parsed.gameName || null,
      gameSlug: game ? game.slug : null,
      gameCategory: game ? (game.category as any) : parsed.gameCategory || null,
      areaName: area ? area.name : null,
      areaSlug: area ? area.slug : null,
      skillLevel: parsed.skillLevel || null,
      playingStyle: parsed.playingStyle || null,
      timePreference: parsed.timePreference || null,
      dayPreference: null,
      languageName: parsed.languageName || null,
      target: parsed.target || 'both',
      intentSummary: parsed.intentSummary || `Search for ${prompt}`,
    };
  } catch (err) {
    console.warn('[Gemini AI Search] API call failed or timed out. Falling back to rule-based parser:', err);
    return parseQueryWithRules(prompt);
  }
}

/**
 * Execute AI Natural Language Player & Match Search.
 */
export async function executeAISearch(
  prompt: string,
  targetFilter: 'players' | 'matches' | 'both' = 'both',
  limit = 10,
  viewerProfileId?: string
): Promise<AISearchResult> {
  const supabase = getSupabaseAdmin();
  const proximityMap = await getProximityMap();

  // 1. Structured Filter Extraction
  const isAiActive = isGeminiConfigured();
  let filters: ExtractedSearchFilters;
  let source: 'gemini_ai' | 'local_parser' = 'local_parser';

  if (isAiActive) {
    try {
      filters = await extractFiltersWithGemini(prompt);
      source = 'gemini_ai';
    } catch {
      filters = parseQueryWithRules(prompt);
      source = 'local_parser';
    }
  } else {
    filters = parseQueryWithRules(prompt);
    source = 'local_parser';
  }

  // Override target if user specified a specific target filter in the request
  if (targetFilter !== 'both') {
    filters.target = targetFilter;
  }

  // Resolve DB IDs for game, area, and language
  let gameId: string | null = null;
  let isPhysical = true;
  if (filters.gameSlug) {
    const { data: g } = await supabase
      .from('games')
      .select('id, slug, name, requires_physical_location')
      .eq('slug', filters.gameSlug)
      .single();
    if (g) {
      gameId = g.id;
      isPhysical = g.requires_physical_location;
    }
  }

  let areaId: string | null = null;
  if (filters.areaSlug && isPhysical) {
    const { data: a } = await supabase
      .from('areas')
      .select('id, slug, name')
      .eq('slug', filters.areaSlug)
      .single();
    if (a) {
      areaId = a.id;
    }
  }

  let languageId: string | null = null;
  if (filters.languageName) {
    const { data: l } = await supabase
      .from('languages')
      .select('id, name')
      .ilike('name', filters.languageName)
      .single();
    if (l) {
      languageId = l.id;
    }
  }

  const results: AISearchResult = {
    query: prompt,
    source,
    modelUsed: source === 'gemini_ai' ? env.geminiModel : undefined,
    extractedFilters: filters,
    summary: filters.intentSummary,
    players: [],
    matches: [],
  };

  // 2. Fetch and Score Players if target is 'players' or 'both'
  if (filters.target === 'players' || filters.target === 'both') {
    // Build Target Context for Matchmaking Engine
    const targetContext: MatchTargetContext = {
      isPhysical,
      gameSlug: filters.gameSlug || '',
      areaId,
      targetLanguageId: languageId,
      targetSkillLevel: filters.skillLevel,
      targetPlayingStyle: filters.playingStyle,
      startTime:
        filters.timePreference === 'morning'
          ? '07:00'
          : filters.timePreference === 'afternoon'
            ? '15:00'
            : filters.timePreference === 'evening'
              ? '18:00'
              : filters.timePreference === 'night'
                ? '20:00'
                : undefined,
      durationMinutes: 90,
    };

    // Fetch candidate profiles via player_games
    let playerGamesQuery = supabase
      .from('player_games')
      .select(
        `
        game_id,
        skill_level,
        playing_style,
        games(id, slug, name, requires_physical_location, game_categories(slug)),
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
      .eq('profiles.account_status', 'active');

    if (gameId) {
      playerGamesQuery = playerGamesQuery.eq('game_id', gameId);
    }

    const { data: candRows, error: pErr } = await playerGamesQuery;
    if (pErr) {
      console.error('[AI Search DB Error]:', pErr);
    }

    if (!pErr && candRows && candRows.length > 0) {
      // Exclude viewer if logged in
      const validRows = viewerProfileId
        ? candRows.filter((r: any) => r.profiles.id !== viewerProfileId)
        : candRows;

      // Group by unique profile ID
      const profileMap = new Map<string, { profile: any; games: any[] }>();
      for (const row of validRows) {
        const p = row.profiles as any;
        const entry = profileMap.get(p.id) || { profile: p, games: [] };
        entry.games.push({
          gameId: row.game_id,
          name: (row.games as any)?.name || 'Game',
          category: (row.games as any)?.game_categories?.slug || 'outdoor',
          skillLevel: row.skill_level,
          playingStyle: row.playing_style,
          isFavorite: false,
        });
        profileMap.set(p.id, entry);
      }

      const candidateIds = Array.from(profileMap.keys());

      // Batch fetch languages
      const { data: allLanguages } = await supabase
        .from('player_languages')
        .select('profile_id, language_id, languages(id, name)')
        .in('profile_id', candidateIds);

      const candidateLangMap = new Map<string, { ids: string[]; names: string[] }>();
      for (const l of allLanguages || []) {
        const entry = candidateLangMap.get(l.profile_id) || { ids: [], names: [] };
        entry.ids.push(l.language_id);
        if ((l.languages as any)?.name) entry.names.push((l.languages as any).name);
        candidateLangMap.set(l.profile_id, entry);
      }

      // Batch fetch availability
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
        } else if (a.availability_type === 'scheduled') {
          entry.slots.push({
            dayOfWeek: a.day_of_week,
            startTime: a.start_time,
            endTime: a.end_time,
          });
        }
        candidateAvailMap.set(a.profile_id, entry);
      }

      const candidateList: {
        score: number;
        reasons: string[];
        profile: any;
        profileGames: any[];
      }[] = [];

      for (const [pId, { profile: p, games: pGames }] of profileMap.entries()) {
        const relevantGame = gameId
          ? pGames.find((g) => g.gameId === gameId)
          : pGames[0];

        const langData = candidateLangMap.get(pId) || { ids: [], names: [] };
        const availData = candidateAvailMap.get(pId) || { instant: false, expiresAt: null, slots: [] };

        const candidateContext: CandidateProfileContext = {
          id: p.id,
          displayName: p.display_name,
          avatarUrl: p.avatar_url,
          role: p.role,
          ageGroup: p.age_group,
          isDemoProfile: p.is_demo_profile,
          areaId: p.area_id,
          areaName: (p.areas as any)?.name || null,
          skillLevel: relevantGame?.skillLevel || null,
          playingStyle: relevantGame?.playingStyle || null,
          languageIds: langData.ids,
          languageNames: langData.names,
          instantAvailable: availData.instant,
          instantExpiresAt: availData.expiresAt,
          scheduledSlots: availData.slots,
        };

        const evalResult = evaluateCandidateCompatibility(
          targetContext,
          candidateContext,
          proximityMap
        );

        const reasons = [...evalResult.reasons];
        if (filters.gameName && relevantGame) {
          reasons.unshift(`Plays ${filters.gameName}`);
        }
        if (filters.areaName && candidateContext.areaName === filters.areaName) {
          reasons.unshift(`Located in ${filters.areaName}`);
        }
        if (filters.skillLevel && candidateContext.skillLevel === filters.skillLevel) {
          reasons.push(`Matches requested ${filters.skillLevel} level`);
        }

        candidateList.push({
          score: evalResult.compatibilityScore,
          reasons: Array.from(new Set(reasons)).slice(0, 4),
          profile: p,
          profileGames: pGames.map((pg) => ({
            name: pg.name,
            skillLevel: pg.skillLevel,
            isFavorite: pg.isFavorite,
          })),
        });
      }

      candidateList.sort((a, b) => b.score - a.score);

      results.players = candidateList.slice(0, limit).map((c) => ({
        id: c.profile.id,
        displayName: c.profile.display_name,
        avatarUrl: c.profile.avatar_url,
        areaName: (c.profile.areas as any)?.name || 'Changanassery',
        skillLevel: c.profileGames[0]?.skillLevel || null,
        playingStyle: c.profileGames[0]?.playingStyle || 'casual',
        isDemoProfile: c.profile.is_demo_profile,
        compatibilityScore: c.score,
        reasons: c.reasons,
        games: c.profileGames,
      }));
    }
  }

  // 3. Fetch Matches if target is 'matches' or 'both'
  if (filters.target === 'matches' || filters.target === 'both') {
    let matchQuery = supabase
      .from('matches')
      .select(
        `
        id,
        match_date,
        start_time,
        duration_minutes,
        total_capacity,
        guest_count,
        status,
        skill_level,
        games(name, requires_physical_location, game_categories(slug)),
        meeting_places(name, areas(name)),
        profiles!matches_organizer_id_fkey(display_name),
        match_participants(status)
      `
      )
      .eq('status', 'open')
      .gte('match_date', new Date().toISOString().split('T')[0]);

    if (gameId) {
      matchQuery = matchQuery.eq('game_id', gameId);
    }
    if (areaId) {
      matchQuery = matchQuery.eq('meeting_places.area_id', areaId);
    }

    const { data: matches, error: mErr } = await matchQuery.limit(limit);

    if (!mErr && matches) {
      results.matches = matches.map((m: any) => {
        const confirmedCount =
          (m.match_participants as any[])?.filter(
            (p) => p.status === 'confirmed'
          ).length || 0;
        const totalOccupied = confirmedCount + (m.guest_count || 0) + 1; // +1 for host
        const availableSpots = Math.max(0, m.total_capacity - totalOccupied);

        return {
          id: m.id,
          gameName: m.games?.name || 'Match',
          category: m.games?.game_categories?.slug || 'outdoor',
          matchDate: m.match_date,
          startTime: m.start_time,
          durationMinutes: m.duration_minutes,
          locationName: m.meeting_places?.name || 'Online Lobby',
          areaName: m.meeting_places?.areas?.name || 'Online',
          totalCapacity: m.total_capacity,
          occupiedCount: totalOccupied,
          availablePositions: availableSpots,
          skillLevel: m.skill_level,
          organizerName: m.profiles?.display_name || 'Organizer',
          status: m.status,
        };
      });
    }
  }

  return results;
}
