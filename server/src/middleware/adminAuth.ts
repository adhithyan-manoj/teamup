import type { NextFunction, Response } from 'express';
import { getSupabaseAdmin } from '../config/supabase.js';
import type { AuthenticatedRequest } from './auth.js';
import { AppError } from './errorHandler.js';

export interface AdminRequest extends AuthenticatedRequest {
  adminProfileId?: string;
}

/**
 * Verifies that the authenticated Clerk user has role = 'admin' in PostgreSQL.
 * Never trusts client-supplied roles or headers.
 */
export async function requireAdmin(
  req: AdminRequest,
  _res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!req.clerkUserId) {
      next(new AppError('Authentication required', 401));
      return;
    }

    const supabase = getSupabaseAdmin();
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('id, role, account_status')
      .eq('clerk_user_id', req.clerkUserId)
      .single();

    if (error || !profile) {
      next(new AppError('Profile not found for authenticated user', 403));
      return;
    }

    if (profile.account_status !== 'active') {
      next(new AppError('Your account is not active', 403));
      return;
    }

    if (profile.role !== 'admin') {
      next(new AppError('Forbidden: Administrator privileges required', 403));
      return;
    }

    req.adminProfileId = profile.id;
    next();
  } catch (err) {
    next(err);
  }
}
