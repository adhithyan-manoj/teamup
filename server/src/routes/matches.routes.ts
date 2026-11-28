import { Router, type Request } from 'express';
import { requireAuth, type AuthenticatedRequest } from '../middleware/auth.js';
import {
  cancelMatch,
  completeMatch,
  createInvitation,
  createJoinRequest,
  createMatch,
  discoverMatches,
  getMatchById,
  getMeetingPlacesByGame,
  getUserMatches,
  joinMatchOpen,
  leaveMatch,
  respondInvitation,
  respondJoinRequest,
  updateSessionDetails,
} from '../services/match.service.js';
import {
  createMatchSchema,
  invitePlayerSchema,
  joinRequestSchema,
  matchDiscoveryQuerySchema,
  updateSessionDetailsSchema,
} from '../validators/match.validator.js';

export const matchesRouter = Router();

function getParam(param: string | string[] | undefined): string {
  if (Array.isArray(param)) return param[0];
  return param || '';
}

// 1. Reference data: Meeting places by game (public)
matchesRouter.get('/meeting-places', async (req, res, next) => {
  try {
    const gameId = req.query.gameId as string | undefined;
    const places = await getMeetingPlacesByGame(gameId);
    res.json({ success: true, data: places });
  } catch (err) {
    next(err);
  }
});

// 2. Discover Matches (public)
matchesRouter.get('/discovery', async (req, res, next) => {
  try {
    const validatedQuery = matchDiscoveryQuerySchema.parse(req.query);
    const result = await discoverMatches(validatedQuery);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
});

// 3. User's Organized / Joined / Invited Matches (protected)
matchesRouter.get('/me/:type', requireAuth, async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const type = getParam(req.params.type) as
      | 'organized'
      | 'joined'
      | 'invitations'
      | 'requests'
      | 'history';
    const matches = await getUserMatches(authReq.clerkUserId!, type);
    res.json({ success: true, data: matches });
  } catch (err) {
    next(err);
  }
});

// 4. Create Match (protected)
matchesRouter.post('/', requireAuth, async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const validatedInput = createMatchSchema.parse(req.body);
    const match = await createMatch(authReq.clerkUserId!, validatedInput);
    res.status(201).json({ success: true, data: match });
  } catch (err) {
    next(err);
  }
});

// 5. Get Match Details by ID (public with optional auth)
matchesRouter.get('/:id', async (req, res, next) => {
  try {
    const matchId = getParam(req.params.id);
    const authReq = req as AuthenticatedRequest;
    const clerkUserId = authReq.clerkUserId;
    const match = await getMatchById(matchId, clerkUserId);
    res.json({ success: true, data: match });
  } catch (err) {
    next(err);
  }
});

// 6. Join Open Match directly (protected)
matchesRouter.post('/:id/join', requireAuth, async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const matchId = getParam(req.params.id);
    const match = await joinMatchOpen(matchId, authReq.clerkUserId!);
    res.json({ success: true, data: match, message: 'Successfully joined match' });
  } catch (err) {
    next(err);
  }
});

// 7. Leave Match / Cancel Participation (protected)
matchesRouter.post('/:id/leave', requireAuth, async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const matchId = getParam(req.params.id);
    const result = await leaveMatch(matchId, authReq.clerkUserId!);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
});

// 8. Submit Join Request for approval-based match (protected)
matchesRouter.post('/:id/join-request', requireAuth, async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const matchId = getParam(req.params.id);
    const input = joinRequestSchema.parse(req.body);
    const request = await createJoinRequest(matchId, authReq.clerkUserId!, input);
    res.status(201).json({ success: true, data: request, message: 'Join request submitted' });
  } catch (err) {
    next(err);
  }
});

// 9. Respond to Join Request (Accept / Reject) (protected)
matchesRouter.post(
  '/:id/join-requests/:requestId/:action',
  requireAuth,
  async (req: Request, res, next) => {
    try {
      const authReq = req as AuthenticatedRequest;
      const matchId = getParam(req.params.id);
      const requestId = getParam(req.params.requestId);
      const action = getParam(req.params.action);
      if (action !== 'accept' && action !== 'reject') {
        res.status(400).json({ success: false, error: 'Action must be accept or reject' });
        return;
      }
      const result = await respondJoinRequest(
        matchId,
        requestId,
        authReq.clerkUserId!,
        action as 'accept' | 'reject'
      );
      res.json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  }
);

// 10. Invite Player to Match (protected)
matchesRouter.post('/:id/invitations', requireAuth, async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const matchId = getParam(req.params.id);
    const input = invitePlayerSchema.parse(req.body);
    const invitation = await createInvitation(matchId, authReq.clerkUserId!, input);
    res.status(201).json({ success: true, data: invitation, message: 'Invitation sent' });
  } catch (err) {
    next(err);
  }
});

// 11. Respond to Match Invitation (Accept / Decline) (protected)
matchesRouter.post(
  '/invitations/:invitationId/:action',
  requireAuth,
  async (req: Request, res, next) => {
    try {
      const authReq = req as AuthenticatedRequest;
      const invitationId = getParam(req.params.invitationId);
      const action = getParam(req.params.action);
      if (action !== 'accept' && action !== 'decline') {
        res.status(400).json({ success: false, error: 'Action must be accept or decline' });
        return;
      }
      const result = await respondInvitation(
        invitationId,
        authReq.clerkUserId!,
        action as 'accept' | 'decline'
      );
      res.json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  }
);

// 12. Update Online Session Details (Room code, password) (protected)
matchesRouter.put('/:id/session-details', requireAuth, async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const matchId = getParam(req.params.id);
    const input = updateSessionDetailsSchema.parse(req.body);
    const sessionDetails = await updateSessionDetails(matchId, authReq.clerkUserId!, input);
    res.json({ success: true, data: sessionDetails, message: 'Session details updated' });
  } catch (err) {
    next(err);
  }
});

// 13. Cancel Match (protected)
matchesRouter.post('/:id/cancel', requireAuth, async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const matchId = getParam(req.params.id);
    const result = await cancelMatch(matchId, authReq.clerkUserId!);
    res.json({ success: true, data: result, message: 'Match cancelled' });
  } catch (err) {
    next(err);
  }
});

// 14. Complete Match (protected)
matchesRouter.post('/:id/complete', requireAuth, async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const matchId = getParam(req.params.id);
    const result = await completeMatch(matchId, authReq.clerkUserId!);
    res.json({ success: true, data: result, message: 'Match marked as completed' });
  } catch (err) {
    next(err);
  }
});
