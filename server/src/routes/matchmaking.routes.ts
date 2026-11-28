import { Router, type Request } from 'express';
import { requireAuth, type AuthenticatedRequest } from '../middleware/auth.js';
import {
  getCandidatesForMatch,
  getPersonalizedRecommendations,
} from '../services/matchmaking.service.js';

export const matchmakingRouter = Router();

function getParam(param: string | string[] | undefined): string {
  if (Array.isArray(param)) return param[0];
  return param || '';
}

// 1. Get Candidate Recommendations to invite to a match (protected)
matchmakingRouter.get(
  '/matches/:matchId/candidates',
  requireAuth,
  async (req: Request, res, next) => {
    try {
      const authReq = req as AuthenticatedRequest;
      const matchId = getParam(req.params.matchId);
      const limit = parseInt((req.query.limit as string) || '10', 10);

      const candidates = await getCandidatesForMatch(
        matchId,
        authReq.clerkUserId!,
        limit
      );
      res.json({ success: true, data: candidates });
    } catch (err) {
      next(err);
    }
  }
);

// 2. Get Personalized Homepage Recommendations (protected)
matchmakingRouter.get(
  '/recommendations',
  requireAuth,
  async (req: Request, res, next) => {
    try {
      const authReq = req as AuthenticatedRequest;
      const category = (req.query.category as string) || undefined;

      const recommendations = await getPersonalizedRecommendations(
        authReq.clerkUserId!,
        category
      );
      res.json({ success: true, data: recommendations });
    } catch (err) {
      next(err);
    }
  }
);
