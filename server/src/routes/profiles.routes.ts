import { Router } from 'express';
import {
  requireAuth,
  type AuthenticatedRequest,
} from '../middleware/auth.js';
import * as profileService from '../services/profile.service.js';
import {
  discoveryQuerySchema,
  setInstantAvailabilitySchema,
  setScheduledAvailabilitySchema,
  updateGamesSchema,
  updateGamingProfilesSchema,
  updateLanguagesSchema,
  updateProfileSchema,
} from '../validators/profile.validator.js';

export const profilesRouter = Router();

// 1. Current user full profile
profilesRouter.get(
  '/me',
  requireAuth,
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const profile = await profileService.getFullProfileByClerkId(
        req.clerkUserId!
      );
      res.json({ success: true, data: profile });
    } catch (err) {
      next(err);
    }
  }
);

// 2. Update current user base profile info
profilesRouter.patch(
  '/me',
  requireAuth,
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const input = updateProfileSchema.parse(req.body);
      const profile = await profileService.updateProfile(
        req.clerkUserId!,
        input
      );
      res.json({
        success: true,
        data: profile,
        message: 'Profile updated successfully',
      });
    } catch (err) {
      next(err);
    }
  }
);

// 3. Update current user games
profilesRouter.put(
  '/me/games',
  requireAuth,
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const input = updateGamesSchema.parse(req.body);
      const profile = await profileService.updateGames(
        req.clerkUserId!,
        input
      );
      res.json({
        success: true,
        data: profile,
        message: 'Games updated successfully',
      });
    } catch (err) {
      next(err);
    }
  }
);

// 4. Update current user languages
profilesRouter.put(
  '/me/languages',
  requireAuth,
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const input = updateLanguagesSchema.parse(req.body);
      const profile = await profileService.updateLanguages(
        req.clerkUserId!,
        input
      );
      res.json({
        success: true,
        data: profile,
        message: 'Languages updated successfully',
      });
    } catch (err) {
      next(err);
    }
  }
);

// 5. Update current user online gaming profiles
profilesRouter.put(
  '/me/gaming-profiles',
  requireAuth,
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const input = updateGamingProfilesSchema.parse(req.body);
      const profile = await profileService.updateGamingProfiles(
        req.clerkUserId!,
        input
      );
      res.json({
        success: true,
        data: profile,
        message: 'Gaming profiles updated successfully',
      });
    } catch (err) {
      next(err);
    }
  }
);

// 6. Set instant availability
profilesRouter.post(
  '/me/availability/instant',
  requireAuth,
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const input = setInstantAvailabilitySchema.parse(req.body);
      const result = await profileService.setInstantAvailability(
        req.clerkUserId!,
        input
      );
      res.json({
        success: true,
        data: result,
        message: 'Instant availability activated',
      });
    } catch (err) {
      next(err);
    }
  }
);

// 7. Clear instant availability
profilesRouter.delete(
  '/me/availability/instant',
  requireAuth,
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const result = await profileService.clearInstantAvailability(
        req.clerkUserId!
      );
      res.json({
        success: true,
        data: result,
        message: 'Instant availability deactivated',
      });
    } catch (err) {
      next(err);
    }
  }
);

// 8. Set weekly scheduled availability
profilesRouter.put(
  '/me/availability/scheduled',
  requireAuth,
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const input = setScheduledAvailabilitySchema.parse(req.body);
      const slots = await profileService.setScheduledAvailability(
        req.clerkUserId!,
        input
      );
      res.json({
        success: true,
        data: slots,
        message: 'Scheduled availability updated',
      });
    } catch (err) {
      next(err);
    }
  }
);

// 9. Discover / search players
profilesRouter.get(
  '/discovery',
  requireAuth,
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const query = discoveryQuerySchema.parse(req.query);
      const result = await profileService.discoverPlayers(query);
      res.json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  }
);

// 10. Public / authenticated profile details by ID
profilesRouter.get(
  '/:id',
  requireAuth,
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const profile = await profileService.getFullProfileById(id);
      res.json({ success: true, data: profile });
    } catch (err) {
      next(err);
    }
  }
);
