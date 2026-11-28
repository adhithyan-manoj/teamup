import { z } from 'zod';

export const createDirectConversationSchema = z.object({
  recipientProfileId: z.string().uuid('Invalid recipient profile ID'),
});

export const sendMessageSchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, 'Message content cannot be empty')
    .max(2000, 'Message cannot exceed 2000 characters'),
});

export const blockUserSchema = z.object({
  blockedProfileId: z.string().uuid('Invalid blocked profile ID'),
});

export const unblockUserSchema = z.object({
  blockedProfileId: z.string().uuid('Invalid blocked profile ID'),
});

export const reportUserSchema = z.object({
  reportedProfileId: z.string().uuid('Invalid reported profile ID').optional(),
  matchId: z.string().uuid('Invalid match ID').optional(),
  communityId: z.string().uuid('Invalid community ID').optional(),
  reason: z
    .string()
    .trim()
    .min(2, 'Reason must be at least 2 characters')
    .max(100, 'Reason cannot exceed 100 characters'),
  details: z
    .string()
    .trim()
    .max(1000, 'Details cannot exceed 1000 characters')
    .optional(),
}).refine(
  (data) => data.reportedProfileId || data.matchId || data.communityId,
  { message: 'Must report a profile, match, or community' }
);

export const conversationPaginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
});

export type CreateDirectConversationInput = z.infer<typeof createDirectConversationSchema>;
export type SendMessageInput = z.infer<typeof sendMessageSchema>;
export type BlockUserInput = z.infer<typeof blockUserSchema>;
export type UnblockUserInput = z.infer<typeof unblockUserSchema>;
export type ReportUserInput = z.infer<typeof reportUserSchema>;
export type ConversationPaginationInput = z.infer<typeof conversationPaginationSchema>;
