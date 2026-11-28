import { Router, type Request, type Response } from 'express';
import { aiSearchQuerySchema } from '../validators/ai-search.validator.js';
import { executeAISearch } from '../services/ai-search.service.js';
import { isGeminiConfigured, env } from '../config/env.js';
import { getSupabaseAdmin } from '../config/supabase.js';

const router = Router();

/**
 * GET /api/search/ai/status
 * Returns current status of Gemini AI Search service.
 */
router.get('/status', (_req: Request, res: Response) => {
  return res.json({
    success: true,
    data: {
      geminiConfigured: isGeminiConfigured(),
      model: env.geminiModel,
      localityScope: 'Changanassery (Town, Perunna, Vazhappally, Kurisummoodu)',
      features: [
        'Natural language player search',
        'Structured filter extraction (Game, Locality, Skill, Style, Time, Language)',
        'Deterministic weighted compatibility ranking',
      ],
    },
  });
});

/**
 * POST /api/search/ai
 * Natural language AI search for players and matches.
 */
router.post('/', async (req: Request, res: Response) => {
  try {
    const parseResult = aiSearchQuerySchema.safeParse(req.body);
    if (!parseResult.success) {
      return res.status(400).json({
        success: false,
        message: 'Invalid search prompt input',
        errors: parseResult.error.errors,
      });
    }

    const { prompt, target, limit } = parseResult.data;

    // Optional auth check to identify viewer and exclude them from results
    let viewerProfileId: string | undefined = undefined;
    const auth = (req as any).auth;
    if (auth && auth.userId) {
      const supabase = getSupabaseAdmin();
      const { data: profile } = await supabase
        .from('profiles')
        .select('id')
        .eq('clerk_user_id', auth.userId)
        .single();
      if (profile) {
        viewerProfileId = profile.id;
      }
    }

    const searchResults = await executeAISearch(
      prompt,
      target,
      limit,
      viewerProfileId
    );

    return res.json({
      success: true,
      data: searchResults,
    });
  } catch (error: any) {
    console.error('[AI Search Route Error]:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to process AI search request',
    });
  }
});

export default router;
