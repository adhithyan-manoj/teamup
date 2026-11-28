import { z } from 'zod';

export const completeOnboardingSchema = z.object({
  ageGroup: z.enum(['below_18', '18_and_above']),
  gameIds: z
    .array(z.string().uuid('Invalid game ID'))
    .min(1, 'Select at least one preferred game'),
  languageIds: z
    .array(z.string().uuid('Invalid language ID'))
    .min(1, 'Select at least one preferred language'),
  areaId: z.string().uuid('Invalid area ID').nullable().optional(),
});

export type CompleteOnboardingInput = z.infer<typeof completeOnboardingSchema>;
