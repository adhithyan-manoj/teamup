import { z } from 'zod';

export const updateProfileSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(2, 'Display name must be at least 2 characters')
    .max(50, 'Display name cannot exceed 50 characters')
    .optional(),
  bio: z
    .string()
    .trim()
    .max(500, 'Bio cannot exceed 500 characters')
    .nullable()
    .optional(),
  ageGroup: z.enum(['below_18', '18_and_above']).optional(),
  areaId: z.string().uuid('Invalid area ID').nullable().optional(),
  avatarUrl: z.string().url('Invalid avatar URL').nullable().optional(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;

export const gamePreferenceItemSchema = z.object({
  gameId: z.string().uuid('Invalid game ID'),
  skillLevel: z.enum(['beginner', 'intermediate', 'advanced']).nullable().optional(),
  playingStyle: z.enum(['casual', 'competitive']).nullable().optional(),
});

export const updateGamesSchema = z.object({
  games: z
    .array(gamePreferenceItemSchema)
    .min(1, 'Please select at least one preferred game'),
});

export type UpdateGamesInput = z.infer<typeof updateGamesSchema>;

export const updateLanguagesSchema = z.object({
  languageIds: z
    .array(z.string().uuid('Invalid language ID'))
    .min(1, 'Please select at least one preferred language'),
});

export type UpdateLanguagesInput = z.infer<typeof updateLanguagesSchema>;

export const gamingProfileItemSchema = z.object({
  gameId: z.string().uuid('Invalid game ID'),
  inGameName: z
    .string()
    .trim()
    .min(1, 'In-game name is required')
    .max(50, 'In-game name cannot exceed 50 characters'),
  playerId: z
    .string()
    .trim()
    .max(60, 'Player ID cannot exceed 60 characters')
    .nullable()
    .optional(),
});

export const updateGamingProfilesSchema = z.object({
  gamingProfiles: z.array(gamingProfileItemSchema),
});

export type UpdateGamingProfilesInput = z.infer<typeof updateGamingProfilesSchema>;

export const setInstantAvailabilitySchema = z.object({
  durationMinutes: z
    .number()
    .int('Duration must be an integer')
    .min(15, 'Minimum duration is 15 minutes')
    .max(480, 'Maximum duration is 8 hours (480 minutes)'),
});

export type SetInstantAvailabilityInput = z.infer<
  typeof setInstantAvailabilitySchema
>;

export const scheduledSlotSchema = z
  .object({
    dayOfWeek: z.number().int().min(0).max(6),
    startTime: z
      .string()
      .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, 'Start time must be HH:mm (24h)'),
    endTime: z
      .string()
      .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, 'End time must be HH:mm (24h)'),
  })
  .refine((data) => data.startTime < data.endTime, {
    message: 'End time must be later than start time',
    path: ['endTime'],
  });

export const setScheduledAvailabilitySchema = z.object({
  slots: z.array(scheduledSlotSchema),
});

export type SetScheduledAvailabilityInput = z.infer<
  typeof setScheduledAvailabilitySchema
>;

export const discoveryQuerySchema = z.object({
  category: z.enum(['outdoor', 'indoor', 'online']).optional(),
  gameId: z.string().uuid('Invalid game ID').optional(),
  areaId: z.string().uuid('Invalid area ID').optional(),
  languageId: z.string().uuid('Invalid language ID').optional(),
  skillLevel: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
  playingStyle: z.enum(['casual', 'competitive']).optional(),
  availability: z.enum(['all', 'instant', 'weekday', 'weekend']).optional(),
  search: z.string().trim().max(100).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
});

export type DiscoveryQueryInput = z.infer<typeof discoveryQuerySchema>;
