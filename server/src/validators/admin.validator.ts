import { z } from 'zod';

export const updateUserStatusSchema = z.object({
  accountStatus: z.enum(['active', 'suspended', 'deactivated']),
});

export const createGameSchema = z.object({
  name: z.string().min(2).max(60).trim(),
  slug: z
    .string()
    .min(2)
    .max(60)
    .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens'),
  categoryId: z.string().uuid(),
  description: z.string().max(300).optional().default(''),
  iconName: z.string().min(1).max(40).optional().default('gamepad-2'),
  defaultMaxPlayers: z.coerce.number().int().min(2).max(30),
  requiresPhysicalLocation: z.boolean(),
  supportsGamingId: z.boolean().optional().default(false),
  isActive: z.boolean().optional().default(true),
});

export const updateGameSchema = createGameSchema.partial();

export const createMeetingPlaceSchema = z.object({
  name: z.string().min(2).max(100).trim(),
  areaId: z.string().uuid(),
  placeType: z.enum(['turf', 'ground', 'court', 'park', 'community_centre']),
  address: z.string().max(250).optional().default(''),
  description: z.string().max(400).optional().default(''),
  isActive: z.boolean().optional().default(true),
  compatibleGameIds: z.array(z.string().uuid()).optional(),
});

export const updateMeetingPlaceSchema = createMeetingPlaceSchema.partial();

export const updateReportStatusSchema = z.object({
  status: z.enum(['pending', 'reviewed', 'dismissed']),
  adminNotes: z.string().max(1000).optional(),
});

export const adminCancelMatchSchema = z.object({
  reason: z.string().max(300).optional(),
});
