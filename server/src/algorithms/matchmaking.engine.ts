// TeamUp Weighted Matchmaking Algorithm Engine
// Mathematically grounded, deterministic, TypeScript-based recommendation engine.
// Supports both Physical (Changanassery locality aware) and Online (geographically unrestricted) game modes.

export interface MatchmakingWeights {
  availability: number;
  areaProximity: number;
  languageCompatibility: number;
  skillCompatibility: number;
  playingStyle: number;
}

export const PHYSICAL_GAME_WEIGHTS: MatchmakingWeights = {
  availability: 0.3,
  areaProximity: 0.3,
  languageCompatibility: 0.15,
  skillCompatibility: 0.15,
  playingStyle: 0.1,
};

export const ONLINE_GAME_WEIGHTS: MatchmakingWeights = {
  availability: 0.35,
  areaProximity: 0.0, // Strictly 0: Location excluded for online multiplayer
  languageCompatibility: 0.35,
  skillCompatibility: 0.2,
  playingStyle: 0.1,
};

export interface MatchTargetContext {
  isPhysical: boolean;
  gameSlug: string;
  matchDate?: string; // YYYY-MM-DD
  dayOfWeek?: number; // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  startTime?: string; // HH:mm:ss
  durationMinutes?: number;
  areaId?: string | null;
  targetLanguageId?: string | null;
  targetSkillLevel?: 'beginner' | 'intermediate' | 'advanced' | null;
  targetPlayingStyle?: 'casual' | 'competitive' | 'both' | null;
  hostLanguageIds?: string[];
}

export interface CandidateProfileContext {
  id: string;
  displayName: string;
  avatarUrl?: string | null;
  role: string;
  ageGroup: 'below_18' | '18_and_above' | null;
  isDemoProfile: boolean;
  areaId?: string | null;
  areaName?: string | null;
  skillLevel?: 'beginner' | 'intermediate' | 'advanced' | null;
  playingStyle?: 'casual' | 'competitive' | 'both' | null;
  languageIds: string[];
  languageNames: string[];
  instantAvailable: boolean;
  instantExpiresAt?: string | null;
  scheduledSlots: {
    dayOfWeek: number;
    startTime: string; // HH:mm
    endTime: string; // HH:mm
  }[];
}

export interface MatchmakingResult {
  candidateId: string;
  compatibilityScore: number; // 0 - 100
  factors: {
    availability: number; // 0 - 1
    areaProximity: number; // 0 - 1
    language: number; // 0 - 1
    skill: number; // 0 - 1
    style: number; // 0 - 1
  };
  reasons: string[];
}

// Convert "HH:mm" or "HH:mm:ss" to total minutes from midnight
function timeToMinutes(timeStr: string): number {
  const parts = timeStr.split(':').map((p) => parseInt(p, 10));
  return (parts[0] || 0) * 60 + (parts[1] || 0);
}

// Check interval overlap between [start1, end1] and [start2, end2]
function getOverlapRatio(
  s1: number,
  e1: number,
  s2: number,
  e2: number
): number {
  const overlapStart = Math.max(s1, s2);
  const overlapEnd = Math.min(e1, e2);
  if (overlapStart >= overlapEnd) return 0;
  const overlapDuration = overlapEnd - overlapStart;
  const targetDuration = Math.max(1, e1 - s1);
  return Math.min(1.0, overlapDuration / targetDuration);
}

/**
 * 1. Calculate Availability Compatibility (0.0 to 1.0)
 */
export function calculateAvailabilityScore(
  target: MatchTargetContext,
  candidate: CandidateProfileContext
): { score: number; reason?: string } {
  // If target match has specific date/time
  if (target.startTime && target.durationMinutes) {
    const targetStartMin = timeToMinutes(target.startTime);
    const targetEndMin = targetStartMin + target.durationMinutes;

    // Check if target date is today and candidate has instant availability
    if (candidate.instantAvailable) {
      if (candidate.instantExpiresAt) {
        const expires = new Date(candidate.instantExpiresAt).getTime();
        const now = Date.now();
        if (expires > now) {
          return {
            score: 1.0,
            reason: '⚡ Active instant availability (Available Now)',
          };
        }
      } else {
        return {
          score: 1.0,
          reason: '⚡ Active instant availability (Available Now)',
        };
      }
    }

    // Check scheduled slots for target dayOfWeek
    const day =
      target.dayOfWeek !== undefined
        ? target.dayOfWeek
        : target.matchDate
        ? new Date(target.matchDate).getDay()
        : -1;

    if (day !== -1) {
      const matchingDaySlots = candidate.scheduledSlots.filter(
        (s) => s.dayOfWeek === day
      );

      if (matchingDaySlots.length > 0) {
        let maxOverlap = 0;
        for (const slot of matchingDaySlots) {
          const slotStart = timeToMinutes(slot.startTime);
          const slotEnd = timeToMinutes(slot.endTime);
          const ratio = getOverlapRatio(
            targetStartMin,
            targetEndMin,
            slotStart,
            slotEnd
          );
          if (ratio > maxOverlap) maxOverlap = ratio;
        }

        if (maxOverlap >= 0.75) {
          return {
            score: 1.0,
            reason: 'Available at requested match schedule',
          };
        } else if (maxOverlap > 0) {
          return {
            score: 0.75,
            reason: 'Partial time window overlap on match day',
          };
        } else {
          // Available on this day, but different time slot
          return {
            score: 0.4,
            reason: 'Regularly active on this day of the week',
          };
        }
      }
    }

    // No slot for this day (unknown availability penalty)
    return { score: 0.15 };
  }

  // General recommendation (e.g. homepage discovery): compare general availability
  if (candidate.instantAvailable) {
    return {
      score: 0.95,
      reason: '⚡ Currently marked Available Now',
    };
  }

  if (candidate.scheduledSlots.length >= 2) {
    return {
      score: 0.75,
      reason: 'Active weekly playing routine',
    };
  }

  return { score: 0.4 };
}

/**
 * 2. Calculate Area Proximity Compatibility (0.0 to 1.0)
 * Evaluated ONLY for Physical Games
 */
export function calculateAreaProximityScore(
  targetAreaId: string | null | undefined,
  candidateAreaId: string | null | undefined,
  proximityMap: Map<string, number>
): { score: number; reason?: string } {
  if (!targetAreaId || !candidateAreaId) {
    return { score: 0.25 };
  }

  if (targetAreaId === candidateAreaId) {
    return {
      score: 1.0,
      reason: 'Located in the same local Changanassery area',
    };
  }

  // Look up proximity in preloaded matrix
  const key1 = `${targetAreaId}_${candidateAreaId}`;
  const key2 = `${candidateAreaId}_${targetAreaId}`;
  const proximity = proximityMap.get(key1) ?? proximityMap.get(key2);

  if (proximity !== undefined) {
    if (proximity >= 0.9) {
      return { score: 0.9, reason: 'Adjacent nearby locality in Changanassery' };
    } else if (proximity >= 0.8) {
      return { score: 0.8, reason: 'Nearby locality in Changanassery' };
    } else if (proximity >= 0.7) {
      return { score: 0.7, reason: 'Accessible Changanassery locality' };
    } else {
      return { score: Math.max(0.2, proximity) };
    }
  }

  return { score: 0.3 };
}

/**
 * 3. Calculate Language Compatibility (0.0 to 1.0)
 */
export function calculateLanguageScore(
  target: MatchTargetContext,
  candidate: CandidateProfileContext
): { score: number; reason?: string } {
  // If specific target language is required
  if (target.targetLanguageId) {
    const speaks = candidate.languageIds.includes(target.targetLanguageId);
    if (speaks) {
      return {
        score: 1.0,
        reason: 'Fluent in the requested match language',
      };
    }
    return { score: 0.0 };
  }

  // Otherwise match against host languages (or general common languages)
  const hostLangs = target.hostLanguageIds || [];
  if (hostLangs.length === 0) {
    // Both speak common local language (e.g. Malayalam)
    const speaksMalayalamOrEnglish = candidate.languageNames.some(
      (n) => n.toLowerCase() === 'malayalam' || n.toLowerCase() === 'english'
    );
    return {
      score: speaksMalayalamOrEnglish ? 0.9 : 0.5,
      reason: speaksMalayalamOrEnglish ? 'Speaks Malayalam / English' : undefined,
    };
  }

  const common = candidate.languageIds.filter((id) => hostLangs.includes(id));
  if (common.length > 0) {
    const ratio = common.length / Math.max(1, hostLangs.length);
    return {
      score: Math.min(1.0, 0.6 + ratio * 0.4),
      reason: `Shares ${common.length} common spoken language(s)`,
    };
  }

  return { score: 0.2 };
}

/**
 * 4. Calculate Skill Compatibility (0.0 to 1.0)
 */
export function calculateSkillScore(
  targetSkill: 'beginner' | 'intermediate' | 'advanced' | null | undefined,
  candidateSkill: 'beginner' | 'intermediate' | 'advanced' | null | undefined
): { score: number; reason?: string } {
  if (!targetSkill || !candidateSkill) {
    return { score: 0.5 };
  }

  if (targetSkill === candidateSkill) {
    const capSkill =
      candidateSkill.charAt(0).toUpperCase() + candidateSkill.slice(1);
    return {
      score: 1.0,
      reason: `Matching ${capSkill} skill level`,
    };
  }

  const levels = ['beginner', 'intermediate', 'advanced'];
  const diff = Math.abs(
    levels.indexOf(targetSkill) - levels.indexOf(candidateSkill)
  );

  if (diff === 1) {
    return { score: 0.65, reason: 'Compatible adjacent skill tier' };
  }

  return { score: 0.25 };
}

/**
 * 5. Calculate Playing Style Compatibility (0.0 to 1.0)
 */
export function calculateStyleScore(
  targetStyle: 'casual' | 'competitive' | 'both' | null | undefined,
  candidateStyle: 'casual' | 'competitive' | 'both' | null | undefined
): { score: number; reason?: string } {
  if (!targetStyle || !candidateStyle) {
    return { score: 0.5 };
  }

  if (targetStyle === candidateStyle || candidateStyle === 'both') {
    const label =
      candidateStyle === 'casual'
        ? 'Prefers casual gameplay'
        : candidateStyle === 'competitive'
        ? 'Competitive playing mindset'
        : 'Flexible playing style';
    return { score: 1.0, reason: label };
  }

  if (targetStyle === 'both') {
    return { score: 0.9 };
  }

  return { score: 0.35 };
}

/**
 * Main Evaluation Engine Function
 * Computes deterministic weighted compatibility score (0 to 100)
 */
export function evaluateCandidateCompatibility(
  target: MatchTargetContext,
  candidate: CandidateProfileContext,
  proximityMap: Map<string, number>,
  customWeights?: Partial<MatchmakingWeights>
): MatchmakingResult {
  const baseWeights = target.isPhysical
    ? PHYSICAL_GAME_WEIGHTS
    : ONLINE_GAME_WEIGHTS;

  const weights: MatchmakingWeights = {
    ...baseWeights,
    ...customWeights,
  };

  const reasons: string[] = [];

  // 1. Availability
  const avail = calculateAvailabilityScore(target, candidate);
  if (avail.reason) reasons.push(avail.reason);

  // 2. Area Proximity (Physical only)
  let areaScore = 0;
  if (target.isPhysical && weights.areaProximity > 0) {
    const prox = calculateAreaProximityScore(
      target.areaId,
      candidate.areaId,
      proximityMap
    );
    areaScore = prox.score;
    if (prox.reason) reasons.push(prox.reason);
  }

  // 3. Language
  const lang = calculateLanguageScore(target, candidate);
  if (lang.reason) reasons.push(lang.reason);

  // 4. Skill
  const skill = calculateSkillScore(
    target.targetSkillLevel,
    candidate.skillLevel
  );
  if (skill.reason) reasons.push(skill.reason);

  // 5. Playing Style
  const style = calculateStyleScore(
    target.targetPlayingStyle,
    candidate.playingStyle
  );
  if (style.reason) reasons.push(style.reason);

  // Calculate weighted sum
  const weightedSum =
    avail.score * weights.availability +
    areaScore * weights.areaProximity +
    lang.score * weights.languageCompatibility +
    skill.score * weights.skillCompatibility +
    style.score * weights.playingStyle;

  const totalApplicableWeight =
    weights.availability +
    (target.isPhysical ? weights.areaProximity : 0) +
    weights.languageCompatibility +
    weights.skillCompatibility +
    weights.playingStyle;

  const rawScore = (weightedSum / Math.max(0.01, totalApplicableWeight)) * 100;
  const compatibilityScore = Math.min(100, Math.max(0, Math.round(rawScore)));

  // Ensure at least 1 reason is present
  if (reasons.length === 0) {
    reasons.push(
      target.isPhysical
        ? 'Compatible local sports enthusiast'
        : 'Active online gaming teammate'
    );
  }

  return {
    candidateId: candidate.id,
    compatibilityScore,
    factors: {
      availability: Math.round(avail.score * 100) / 100,
      areaProximity: Math.round(areaScore * 100) / 100,
      language: Math.round(lang.score * 100) / 100,
      skill: Math.round(skill.score * 100) / 100,
      style: Math.round(style.score * 100) / 100,
    },
    reasons: reasons.slice(0, 3), // Top 3 most relevant reasons
  };
}
