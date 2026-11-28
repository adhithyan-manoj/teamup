import { Router, type Request } from 'express';
import { requireAuth, type AuthenticatedRequest } from '../middleware/auth.js';
import {
  createCommunity,
  getCommunities,
  getCommunityById,
  getCommunityConversation,
  getFriendRequests,
  getFriends,
  getFriendshipStatus,
  getMatchWaitlist,
  joinCommunity,
  joinMatchWaitlist,
  leaveCommunity,
  leaveMatchWaitlist,
  promoteWaitlistPlayer,
  removeFriend,
  respondFriendRequest,
  sendFriendRequest,
} from '../services/social.service.js';
import {
  communityQuerySchema,
  createCommunitySchema,
  promoteWaitlistSchema,
  removeFriendSchema,
  respondFriendRequestSchema,
  sendFriendRequestSchema,
} from '../validators/social.validator.js';

export const socialRouter = Router();

function getParam(param: string | string[] | undefined): string {
  if (Array.isArray(param)) return param[0];
  return param || '';
}

/**
 * ============================================================================
 * FRIENDS ROUTES
 * ============================================================================
 */

// 1. Get user friends (protected)
socialRouter.get('/friends', requireAuth, async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const friends = await getFriends(authReq.clerkUserId!);
    res.json({ success: true, data: friends });
  } catch (err) {
    next(err);
  }
});

// 2. Get friend requests (incoming & outgoing) (protected)
socialRouter.get('/friends/requests', requireAuth, async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const requests = await getFriendRequests(authReq.clerkUserId!);
    res.json({ success: true, data: requests });
  } catch (err) {
    next(err);
  }
});

// 3. Get friendship status with a specific profile (protected)
socialRouter.get('/friends/status/:targetId', requireAuth, async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const targetId = getParam(req.params.targetId);
    const status = await getFriendshipStatus(authReq.clerkUserId!, targetId);
    res.json({ success: true, data: status });
  } catch (err) {
    next(err);
  }
});

// 4. Send friend request (protected)
socialRouter.post('/friends/request', requireAuth, async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const { addresseeId } = sendFriendRequestSchema.parse(req.body);
    const result = await sendFriendRequest(authReq.clerkUserId!, addresseeId);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
});

// 5. Respond to friend request (protected)
socialRouter.post('/friends/respond', requireAuth, async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const { friendshipId, action } = respondFriendRequestSchema.parse(req.body);
    const result = await respondFriendRequest(authReq.clerkUserId!, friendshipId, action);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
});

// 6. Remove friend (protected)
socialRouter.delete('/friends/:friendProfileId', requireAuth, async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const friendProfileId = getParam(req.params.friendProfileId);
    const result = await removeFriend(authReq.clerkUserId!, friendProfileId);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
});

/**
 * ============================================================================
 * COMMUNITIES ROUTES
 * ============================================================================
 */

// 7. Discover Communities (public / optionally authenticated)
socialRouter.get('/communities', async (req: Request, res, next) => {
  try {
    const query = communityQuerySchema.parse(req.query);
    const authReq = req as AuthenticatedRequest;
    const communities = await getCommunities(query, authReq.clerkUserId);
    res.json({ success: true, data: communities });
  } catch (err) {
    next(err);
  }
});

// 8. Get Community Details (public / optionally authenticated)
socialRouter.get('/communities/:id', async (req: Request, res, next) => {
  try {
    const id = getParam(req.params.id);
    const authReq = req as AuthenticatedRequest;
    const community = await getCommunityById(id, authReq.clerkUserId);
    res.json({ success: true, data: community });
  } catch (err) {
    next(err);
  }
});

// 9. Create Community (protected)
socialRouter.post('/communities', requireAuth, async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const input = createCommunitySchema.parse(req.body);
    const community = await createCommunity(authReq.clerkUserId!, input);
    res.status(201).json({ success: true, data: community });
  } catch (err) {
    next(err);
  }
});

// 10. Join Community (protected)
socialRouter.post('/communities/:id/join', requireAuth, async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const id = getParam(req.params.id);
    const result = await joinCommunity(authReq.clerkUserId!, id);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
});

// 11. Leave Community (protected)
socialRouter.post('/communities/:id/leave', requireAuth, async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const id = getParam(req.params.id);
    const result = await leaveCommunity(authReq.clerkUserId!, id);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
});

// 12. Get Community Conversation (protected)
socialRouter.get('/communities/:id/conversation', requireAuth, async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const id = getParam(req.params.id);
    const conversation = await getCommunityConversation(authReq.clerkUserId!, id);
    res.json({ success: true, data: conversation });
  } catch (err) {
    next(err);
  }
});

/**
 * ============================================================================
 * MATCH WAITLIST ROUTES
 * ============================================================================
 */

// 13. Get Match Waitlist (public / authenticated)
socialRouter.get('/matches/:id/waitlist', async (req: Request, res, next) => {
  try {
    const matchId = getParam(req.params.id);
    const authReq = req as AuthenticatedRequest;
    const result = await getMatchWaitlist(matchId, authReq.clerkUserId);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
});

// 14. Join Match Waitlist (protected)
socialRouter.post('/matches/:id/waitlist/join', requireAuth, async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const matchId = getParam(req.params.id);
    const result = await joinMatchWaitlist(authReq.clerkUserId!, matchId);
    res.status(201).json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
});

// 15. Leave Match Waitlist (protected)
socialRouter.post('/matches/:id/waitlist/leave', requireAuth, async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const matchId = getParam(req.params.id);
    const result = await leaveMatchWaitlist(authReq.clerkUserId!, matchId);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
});

// 16. Promote Waitlist Player (protected, organizer only)
socialRouter.post('/matches/:id/waitlist/promote', requireAuth, async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const matchId = getParam(req.params.id);
    const { waitlistProfileId } = promoteWaitlistSchema.parse({
      matchId,
      waitlistProfileId: req.body.waitlistProfileId,
    });
    const result = await promoteWaitlistPlayer(
      authReq.clerkUserId!,
      matchId,
      waitlistProfileId
    );
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
});
