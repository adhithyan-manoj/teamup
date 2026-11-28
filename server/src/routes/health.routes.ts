import { Router } from 'express';
import {
  env,
  isClerkConfigured,
  isSupabaseAdminConfigured,
} from '../config/env.js';

export const healthRouter = Router();

healthRouter.get('/', (_req, res) => {
  res.json({
    success: true,
    data: {
      status: 'ok',
      service: 'teamup-server',
      timezone: env.appTimezone,
      integrations: {
        clerkConfigured: isClerkConfigured(),
        supabaseConfigured: Boolean(env.supabaseUrl && env.supabasePublishableKey),
        supabaseAdminConfigured: isSupabaseAdminConfigured(),
      },
    },
  });
});
