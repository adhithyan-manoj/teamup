import { z } from 'zod';

export const aiSearchQuerySchema = z.object({
  prompt: z
    .string()
    .min(2, 'Search prompt must be at least 2 characters long')
    .max(500, 'Search prompt cannot exceed 500 characters')
    .trim(),
  target: z.enum(['players', 'matches', 'both']).optional().default('both'),
  limit: z.coerce.number().int().min(1).max(30).optional().default(10),
});

export type AISearchQueryInput = z.infer<typeof aiSearchQuerySchema>;
