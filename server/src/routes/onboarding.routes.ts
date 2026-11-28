import { Router } from 'express';
import {
  requireAuth,
  type AuthenticatedRequest,
} from '../middleware/auth.js';
import {
  completeUserOnboarding,
  ensureProfileForClerkUser,
  getOnboardingOptions,
} from '../services/onboarding.service.js';
import { completeOnboardingSchema } from '../validators/onboarding.validator.js';

export const onboardingRouter = Router();

onboardingRouter.get('/options', async (_req, res, next) => {
  try {
    const options = await getOnboardingOptions();
    res.json({ success: true, data: options });
  } catch (err) {
    next(err);
  }
});

onboardingRouter.get(
  '/status',
  requireAuth,
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const profile = await ensureProfileForClerkUser(req.clerkUserId!);
      res.json({
        success: true,
        data: {
          onboardingCompleted: profile.onboarding_completed,
          profile,
        },
      });
    } catch (err) {
      next(err);
    }
  }
);

onboardingRouter.post(
  '/complete',
  requireAuth,
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const input = completeOnboardingSchema.parse(req.body);
      const profile = await completeUserOnboarding(req.clerkUserId!, input);
      res.json({
        success: true,
        data: {
          onboardingCompleted: true,
          profile,
        },
      });
    } catch (err) {
      next(err);
    }
  }
);
