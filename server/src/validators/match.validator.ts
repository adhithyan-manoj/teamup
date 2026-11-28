import { z } from 'zod';

export const createMatchSchema = z.object({
  gameId: z.string().uuid({ message: 'Valid game ID is required' }),
  matchDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, { message: 'Date must be formatted as YYYY-MM-DD' }),
  startTime: z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/, { message: 'Start time must be formatted as HH:mm or HH:mm:ss' }),
  durationMinutes: z.coerce
    .number()
    .min(15, { message: 'Duration must be at least 15 minutes' })
    .max(480, { message: 'Duration cannot exceed 8 hours (480 minutes)' })
    .default(60),
  totalCapacity: z.coerce
    .number()
    .min(2, { message: 'Total capacity must be at least 2 players' })
    .max(50, { message: 'Total capacity cannot exceed 50 players' }),
  guestCount: z.coerce
    .number()
    .min(0, { message: 'Guest count cannot be negative' })
    .default(0),
  meetingPlaceId: z.string().uuid().optional().nullable(),
  joiningMethod: z.enum(['open', 'approval', 'private']).default('open'),
  preferredLanguageId: z.string().uuid().optional().nullable(),
  skillLevel: z.enum(['beginner', 'intermediate', 'advanced']).optional().nullable(),
  playingStyle: z.enum(['casual', 'competitive']).optional().nullable(),
  additionalInstructions: z.string().max(1000).optional().nullable(),
  sessionDetails: z
    .object({
      roomCode: z.string().max(100).optional().nullable(),
      roomPassword: z.string().max(100).optional().nullable(),
      joiningInstructions: z.string().max(1000).optional().nullable(),
    })
    .optional()
    .nullable(),
});

export const updateMatchSchema = z.object({
  matchDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, { message: 'Date must be formatted as YYYY-MM-DD' })
    .optional(),
  startTime: z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/, { message: 'Start time must be formatted as HH:mm' })
    .optional(),
  durationMinutes: z.coerce.number().min(15).max(480).optional(),
  totalCapacity: z.coerce.number().min(2).max(50).optional(),
  guestCount: z.coerce.number().min(0).optional(),
  meetingPlaceId: z.string().uuid().optional().nullable(),
  joiningMethod: z.enum(['open', 'approval', 'private']).optional(),
  preferredLanguageId: z.string().uuid().optional().nullable(),
  skillLevel: z.enum(['beginner', 'intermediate', 'advanced']).optional().nullable(),
  playingStyle: z.enum(['casual', 'competitive']).optional().nullable(),
  additionalInstructions: z.string().max(1000).optional().nullable(),
});

export const updateSessionDetailsSchema = z.object({
  roomCode: z.string().max(100).optional().nullable(),
  roomPassword: z.string().max(100).optional().nullable(),
  joiningInstructions: z.string().max(1000).optional().nullable(),
});

export const matchDiscoveryQuerySchema = z.object({
  category: z.enum(['outdoor', 'indoor', 'online']).optional(),
  gameId: z.string().uuid().optional(),
  areaId: z.string().uuid().optional(),
  languageId: z.string().uuid().optional(),
  skillLevel: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
  playingStyle: z.enum(['casual', 'competitive']).optional(),
  joiningMethod: z.enum(['open', 'approval', 'private']).optional(),
  status: z.enum(['recruiting', 'full', 'completed', 'cancelled', 'all']).default('recruiting'),
  date: z.string().optional(), // 'today', 'tomorrow', 'weekend', 'upcoming', or YYYY-MM-DD
  search: z.string().optional(),
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(50).default(12),
});

export const joinRequestSchema = z.object({
  message: z.string().max(500).optional().nullable(),
});

export const invitePlayerSchema = z.object({
  inviteeProfileId: z.string().uuid({ message: 'Valid invitee profile ID is required' }),
});

export type CreateMatchInput = z.infer<typeof createMatchSchema>;
export type UpdateMatchInput = z.infer<typeof updateMatchSchema>;
export type UpdateSessionDetailsInput = z.infer<typeof updateSessionDetailsSchema>;
export type MatchDiscoveryQueryInput = z.infer<typeof matchDiscoveryQuerySchema>;
export type JoinRequestInput = z.infer<typeof joinRequestSchema>;
export type InvitePlayerInput = z.infer<typeof invitePlayerSchema>;
