import cors from 'cors';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import { env } from './config/env.js';
import { applyClerkMiddleware } from './middleware/auth.js';
import { errorHandler } from './middleware/errorHandler.js';
import { communicationRouter } from './routes/communication.routes.js';
import { healthRouter } from './routes/health.routes.js';
import { matchesRouter } from './routes/matches.routes.js';
import { matchmakingRouter } from './routes/matchmaking.routes.js';
import { onboardingRouter } from './routes/onboarding.routes.js';
import { profilesRouter } from './routes/profiles.routes.js';
import { socialRouter } from './routes/social.routes.js';
import aiSearchRouter from './routes/ai-search.routes.js';
import { adminRouter } from './routes/admin.routes.js';

export function createApp() {
  const app = express();
  app.set('trust proxy', 1);

  const allowedOrigins = [
    env.frontendUrl,
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '',
    process.env.VERCEL_BRANCH_URL
      ? `https://${process.env.VERCEL_BRANCH_URL}`
      : '',
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : '',
  ].filter(Boolean);

  app.use(helmet());
  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
          callback(null, true);
        } else {
          callback(new Error('Not allowed by CORS'));
        }
      },
      credentials: true,
    })
  );
  app.use(express.json({ limit: '1mb' }));

  app.use(
    '/api',
    rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 300,
      standardHeaders: true,
      legacyHeaders: false,
    })
  );

  app.use(applyClerkMiddleware());

  app.use('/api/health', healthRouter);
  app.use('/api/onboarding', onboardingRouter);
  app.use('/api/v1/onboarding', onboardingRouter);
  app.use('/api/profiles', profilesRouter);
  app.use('/api/v1/profiles', profilesRouter);
  app.use('/api/matches', matchesRouter);
  app.use('/api/v1/matches', matchesRouter);
  app.use('/api/matchmaking', matchmakingRouter);
  app.use('/api/v1/matchmaking', matchmakingRouter);
  app.use('/api/communication', communicationRouter);
  app.use('/api/v1/communication', communicationRouter);
  app.use('/api/social', socialRouter);
  app.use('/api/v1/social', socialRouter);
  app.use('/api/search/ai', aiSearchRouter);
  app.use('/api/v1/search/ai', aiSearchRouter);
  app.use('/api/admin', adminRouter);
  app.use('/api/v1/admin', adminRouter);

  app.use((_req, res) => {
    res.status(404).json({
      success: false,
      error: 'API route not found',
    });
  });

  app.use(errorHandler);

  return app;
}
