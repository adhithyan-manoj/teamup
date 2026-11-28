import { clerkMiddleware, getAuth } from '@clerk/express';
import type { NextFunction, Request, Response } from 'express';
import { isClerkConfigured } from '../config/env.js';
import { AppError } from './errorHandler.js';

export interface AuthenticatedRequest extends Request {
  clerkUserId?: string;
}

export function applyClerkMiddleware() {
  if (!isClerkConfigured()) {
    return (_req: Request, _res: Response, next: NextFunction) => next();
  }
  return clerkMiddleware();
}

export function requireAuth(
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): void {
  if (!isClerkConfigured()) {
    next(
      new AppError(
        'Clerk authentication is not configured on the server.',
        503
      )
    );
    return;
  }

  const auth = getAuth(req);
  if (!auth.userId) {
    next(new AppError('Authentication required', 401));
    return;
  }

  req.clerkUserId = auth.userId;
  next();
}
