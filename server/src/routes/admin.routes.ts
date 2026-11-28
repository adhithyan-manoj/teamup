import { Router } from 'express';
import { requireAdmin, type AdminRequest } from '../middleware/adminAuth.js';
import { requireAuth, type AuthenticatedRequest } from '../middleware/auth.js';
import { AppError } from '../middleware/errorHandler.js';
import {
  cancelMatchAdmin,
  checkAdminStatus,
  createGameAdmin,
  createMeetingPlaceAdmin,
  getPlatformAnalytics,
  listCommunitiesAdmin,
  listGamesAdmin,
  listMatchesAdmin,
  listMeetingPlacesAdmin,
  listReportsAdmin,
  listUsers,
  resolveReportAdmin,
  toggleCommunityAdmin,
  updateGameAdmin,
  updateMeetingPlaceAdmin,
  updateUserStatus,
} from '../services/admin.service.js';
import {
  createGameSchema,
  createMeetingPlaceSchema,
  updateGameSchema,
  updateMeetingPlaceSchema,
  updateReportStatusSchema,
  updateUserStatusSchema,
} from '../validators/admin.validator.js';

export const adminRouter = Router();

// Check whether authenticated user is an admin
adminRouter.get('/me', requireAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const status = await checkAdminStatus(req.clerkUserId!);
    res.json({ success: true, data: status });
  } catch (err) {
    next(err);
  }
});

// Protect all remaining admin routes with requireAuth + requireAdmin
adminRouter.use(requireAuth, requireAdmin);

adminRouter.get('/analytics', async (_req, res, next) => {
  try {
    const data = await getPlatformAnalytics();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

// Users
adminRouter.get('/users', async (req, res, next) => {
  try {
    const search = typeof req.query.search === 'string' ? req.query.search : '';
    const status = typeof req.query.status === 'string' ? req.query.status : 'all';
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 20);
    const data = await listUsers(search, status, page, limit);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

adminRouter.patch('/users/:id/status', async (req: AdminRequest, res, next) => {
  try {
    const parsed = updateUserStatusSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new AppError('Invalid account status payload', 400, parsed.error.flatten());
    }
    const data = await updateUserStatus(
      String(req.params.id),
      parsed.data.accountStatus,
      req.adminProfileId!
    );
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

// Games
adminRouter.get('/games', async (_req, res, next) => {
  try {
    const data = await listGamesAdmin();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

adminRouter.post('/games', async (req, res, next) => {
  try {
    const parsed = createGameSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new AppError('Invalid game payload', 400, parsed.error.flatten());
    }
    const data = await createGameAdmin(parsed.data);
    res.status(201).json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

adminRouter.patch('/games/:id', async (req, res, next) => {
  try {
    const parsed = updateGameSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new AppError('Invalid game update payload', 400, parsed.error.flatten());
    }
    const data = await updateGameAdmin(String(req.params.id), parsed.data);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

// Meeting Places & Areas
adminRouter.get('/meeting-places', async (_req, res, next) => {
  try {
    const data = await listMeetingPlacesAdmin();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

adminRouter.post('/meeting-places', async (req, res, next) => {
  try {
    const parsed = createMeetingPlaceSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new AppError('Invalid meeting place payload', 400, parsed.error.flatten());
    }
    const data = await createMeetingPlaceAdmin(parsed.data);
    res.status(201).json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

adminRouter.patch('/meeting-places/:id', async (req, res, next) => {
  try {
    const parsed = updateMeetingPlaceSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new AppError('Invalid meeting place update payload', 400, parsed.error.flatten());
    }
    const data = await updateMeetingPlaceAdmin(String(req.params.id), parsed.data);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

// Reports
adminRouter.get('/reports', async (req, res, next) => {
  try {
    const status = typeof req.query.status === 'string' ? req.query.status : 'all';
    const data = await listReportsAdmin(status);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

adminRouter.patch('/reports/:id', async (req, res, next) => {
  try {
    const parsed = updateReportStatusSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new AppError('Invalid report update payload', 400, parsed.error.flatten());
    }
    const data = await resolveReportAdmin(
      String(req.params.id),
      parsed.data.status,
      parsed.data.adminNotes
    );
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

// Matches moderation
adminRouter.get('/matches', async (req, res, next) => {
  try {
    const limit = Number(req.query.limit || 30);
    const data = await listMatchesAdmin(limit);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

adminRouter.post('/matches/:id/cancel', async (req, res, next) => {
  try {
    const data = await cancelMatchAdmin(String(req.params.id));
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

// Communities moderation
adminRouter.get('/communities', async (_req, res, next) => {
  try {
    const data = await listCommunitiesAdmin();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

adminRouter.patch('/communities/:id/status', async (req, res, next) => {
  try {
    const isActive = Boolean(req.body?.isActive);
    const data = await toggleCommunityAdmin(String(req.params.id), isActive);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});
