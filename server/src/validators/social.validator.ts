import { z } from 'zod';

export const sendFriendRequestSchema = z.object({
  addresseeId: z.string().uuid('Invalid addressee profile ID'),
});

export const respondFriendRequestSchema = z.object({
  friendshipId: z.string().uuid('Invalid friendship ID'),
  action: z.enum(['accept', 'decline']),
});

export const removeFriendSchema = z.object({
  friendProfileId: z.string().uuid('Invalid friend profile ID'),
});

export const createCommunitySchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, 'Community name must be at least 3 characters')
    .max(60, 'Community name cannot exceed 60 characters'),
  description: z
    .string()
    .trim()
    .min(5, 'Description must be at least 5 characters')
    .max(500, 'Description cannot exceed 500 characters'),
  gameId: z.string().uuid('Valid game ID is required'),
  imageUrl: z.string().url('Invalid image URL').optional().or(z.literal('')),
});

export const communityQuerySchema = z.object({
  gameId: z.string().uuid('Invalid game ID').optional(),
  search: z.string().trim().optional(),
});

export const joinWaitlistSchema = z.object({
  matchId: z.string().uuid('Invalid match ID'),
});

export const promoteWaitlistSchema = z.object({
  matchId: z.string().uuid('Invalid match ID'),
  waitlistProfileId: z.string().uuid('Invalid waitlist profile ID'),
});

export type SendFriendRequestInput = z.infer<typeof sendFriendRequestSchema>;
export type RespondFriendRequestInput = z.infer<typeof respondFriendRequestSchema>;
export type RemoveFriendInput = z.infer<typeof removeFriendSchema>;
export type CreateCommunityInput = z.infer<typeof createCommunitySchema>;
export type CommunityQueryInput = z.infer<typeof communityQuerySchema>;
export type JoinWaitlistInput = z.infer<typeof joinWaitlistSchema>;
export type PromoteWaitlistInput = z.infer<typeof promoteWaitlistSchema>;
