-- Phase 2: Clerk Authentication, Profiles, and Onboarding Schema
-- Safe to run on a fresh Supabase database.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Game Categories
CREATE TABLE IF NOT EXISTS public.game_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE CHECK (slug IN ('outdoor', 'indoor', 'online')),
  name TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Games
CREATE TABLE IF NOT EXISTS public.games (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL UNIQUE,
  category_id UUID NOT NULL REFERENCES public.game_categories(id) ON DELETE RESTRICT,
  description TEXT NOT NULL DEFAULT '',
  icon_name TEXT NOT NULL DEFAULT 'gamepad-2',
  default_players INTEGER NOT NULL DEFAULT 2 CHECK (default_players >= 2),
  requires_physical_location BOOLEAN NOT NULL DEFAULT true,
  supports_gaming_id BOOLEAN NOT NULL DEFAULT false,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Supported Areas (Changanassery scope; Fathimapuram excluded)
CREATE TABLE IF NOT EXISTS public.areas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL UNIQUE,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. Languages
CREATE TABLE IF NOT EXISTS public.languages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL UNIQUE,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 5. Profiles (mapped to Clerk user ID via text clerk_user_id)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clerk_user_id TEXT UNIQUE,
  display_name TEXT NOT NULL,
  avatar_url TEXT,
  role TEXT NOT NULL DEFAULT 'player' CHECK (role IN ('player', 'admin')),
  age_group TEXT CHECK (age_group IN ('below_18', '18_and_above')),
  area_id UUID REFERENCES public.areas(id) ON DELETE SET NULL,
  bio TEXT,
  onboarding_completed BOOLEAN NOT NULL DEFAULT false,
  account_status TEXT NOT NULL DEFAULT 'active' CHECK (account_status IN ('active', 'suspended')),
  is_demo_profile BOOLEAN NOT NULL DEFAULT false,
  is_login_enabled BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 6. Player Games
CREATE TABLE IF NOT EXISTS public.player_games (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  game_id UUID NOT NULL REFERENCES public.games(id) ON DELETE CASCADE,
  skill_level TEXT CHECK (skill_level IN ('beginner', 'intermediate', 'advanced')),
  playing_style TEXT CHECK (playing_style IN ('casual', 'competitive')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (profile_id, game_id)
);

-- 7. Player Languages
CREATE TABLE IF NOT EXISTS public.player_languages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  language_id UUID NOT NULL REFERENCES public.languages(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (profile_id, language_id)
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_profiles_clerk_user_id ON public.profiles(clerk_user_id);
CREATE INDEX IF NOT EXISTS idx_profiles_area_id ON public.profiles(area_id);
CREATE INDEX IF NOT EXISTS idx_games_category_id ON public.games(category_id);
CREATE INDEX IF NOT EXISTS idx_player_games_profile_id ON public.player_games(profile_id);
CREATE INDEX IF NOT EXISTS idx_player_languages_profile_id ON public.player_languages(profile_id);

-- Updated_at trigger helper
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_games_updated_at ON public.games;
CREATE TRIGGER trg_games_updated_at
  BEFORE UPDATE ON public.games
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_areas_updated_at ON public.areas;
CREATE TRIGGER trg_areas_updated_at
  BEFORE UPDATE ON public.areas
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_profiles_updated_at ON public.profiles;
CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_player_games_updated_at ON public.player_games;
CREATE TRIGGER trg_player_games_updated_at
  BEFORE UPDATE ON public.player_games
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Prevent users from escalating their own role via direct RLS updates
CREATE OR REPLACE FUNCTION public.prevent_role_self_escalation()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.role IS DISTINCT FROM OLD.role AND auth.role() <> 'service_role' THEN
    RAISE EXCEPTION 'Only administrators can change user roles';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_profiles_prevent_role_escalation ON public.profiles;
CREATE TRIGGER trg_profiles_prevent_role_escalation
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.prevent_role_self_escalation();

-- Enable Row Level Security
ALTER TABLE public.game_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.games ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.areas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.languages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.player_games ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.player_languages ENABLE ROW LEVEL SECURITY;

-- Public/Authenticated Read Policies for Reference Tables
DROP POLICY IF EXISTS "Anyone can read game categories" ON public.game_categories;
CREATE POLICY "Anyone can read game categories"
  ON public.game_categories FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Anyone can read active games" ON public.games;
CREATE POLICY "Anyone can read active games"
  ON public.games FOR SELECT
  USING (is_active = true);

DROP POLICY IF EXISTS "Anyone can read active areas" ON public.areas;
CREATE POLICY "Anyone can read active areas"
  ON public.areas FOR SELECT
  USING (is_active = true);

DROP POLICY IF EXISTS "Anyone can read active languages" ON public.languages;
CREATE POLICY "Anyone can read active languages"
  ON public.languages FOR SELECT
  USING (is_active = true);

-- Profile Policies (Clerk third-party auth uses JWT sub claim)
DROP POLICY IF EXISTS "Authenticated users can read active profiles" ON public.profiles;
CREATE POLICY "Authenticated users can read active profiles"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (account_status = 'active' OR clerk_user_id = (auth.jwt() ->> 'sub'));

DROP POLICY IF EXISTS "Users can create their own profile" ON public.profiles;
CREATE POLICY "Users can create their own profile"
  ON public.profiles FOR INSERT
  TO authenticated
  WITH CHECK (
    clerk_user_id = (auth.jwt() ->> 'sub')
    AND role = 'player'
    AND is_demo_profile = false
  );

DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (clerk_user_id = (auth.jwt() ->> 'sub'))
  WITH CHECK (clerk_user_id = (auth.jwt() ->> 'sub'));

-- Player Games Policies
DROP POLICY IF EXISTS "Authenticated users can read player games" ON public.player_games;
CREATE POLICY "Authenticated users can read player games"
  ON public.player_games FOR SELECT
  TO authenticated
  USING (true);

DROP POLICY IF EXISTS "Users can manage their own player games" ON public.player_games;
CREATE POLICY "Users can manage their own player games"
  ON public.player_games FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = player_games.profile_id
        AND p.clerk_user_id = (auth.jwt() ->> 'sub')
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = player_games.profile_id
        AND p.clerk_user_id = (auth.jwt() ->> 'sub')
    )
  );

-- Player Languages Policies
DROP POLICY IF EXISTS "Authenticated users can read player languages" ON public.player_languages;
CREATE POLICY "Authenticated users can read player languages"
  ON public.player_languages FOR SELECT
  TO authenticated
  USING (true);

DROP POLICY IF EXISTS "Users can manage their own player languages" ON public.player_languages;
CREATE POLICY "Users can manage their own player languages"
  ON public.player_languages FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = player_languages.profile_id
        AND p.clerk_user_id = (auth.jwt() ->> 'sub')
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = player_languages.profile_id
        AND p.clerk_user_id = (auth.jwt() ->> 'sub')
    )
  );

-- Seed Reference Data (Idempotent)
INSERT INTO public.game_categories (slug, name, display_order)
VALUES
  ('outdoor', 'Outdoor Sports', 1),
  ('indoor', 'Indoor & Recreational', 2),
  ('online', 'Online Games', 3)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.areas (slug, name)
VALUES
  ('changanassery-town', 'Changanassery Town'),
  ('perunna', 'Perunna'),
  ('vazhappally', 'Vazhappally'),
  ('kurisummoodu', 'Kurisummoodu')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.languages (code, name)
VALUES
  ('ml', 'Malayalam'),
  ('en', 'English'),
  ('hi', 'Hindi'),
  ('ta', 'Tamil'),
  ('kn', 'Kannada'),
  ('te', 'Telugu')
ON CONFLICT (code) DO NOTHING;

-- Seed 16 Initial Games
WITH cats AS (
  SELECT id, slug FROM public.game_categories
)
INSERT INTO public.games (slug, name, category_id, description, icon_name, default_players, requires_physical_location, supports_gaming_id)
SELECT v.slug, v.name, c.id, v.description, v.icon_name, v.default_players, v.requires_physical_location, v.supports_gaming_id
FROM (
  VALUES
    ('football', 'Football', 'outdoor', '5v5, 7v7, or 11v11 turf and ground football matches.', 'trophy', 10, true, false),
    ('cricket', 'Cricket', 'outdoor', 'Local turf and ground cricket matches.', 'trophy', 12, true, false),
    ('basketball', 'Basketball', 'outdoor', 'Half-court and full-court basketball games.', 'trophy', 10, true, false),
    ('volleyball', 'Volleyball', 'outdoor', 'Outdoor court volleyball matches.', 'trophy', 12, true, false),
    ('tennis', 'Tennis', 'outdoor', 'Singles and doubles tennis sessions.', 'trophy', 2, true, false),
    ('chess', 'Chess', 'indoor', 'Casual and rated over-the-board chess games.', 'crown', 2, true, false),
    ('carrom', 'Carrom', 'indoor', 'Doubles and singles carrom board sessions.', 'circle-dot', 4, true, false),
    ('badminton', 'Badminton', 'indoor', 'Singles and doubles indoor badminton.', 'wind', 4, true, false),
    ('table-tennis', 'Table tennis', 'indoor', 'Singles and doubles table tennis matches.', 'circle-dot', 2, true, false),
    ('pool', 'Pool', 'indoor', '8-ball and 9-ball pool sessions.', 'circle-dot', 2, true, false),
    ('pubg', 'PUBG', 'online', 'Squad and duo battle royale matches.', 'gamepad-2', 4, false, true),
    ('bgmi', 'BGMI', 'online', 'Battlegrounds Mobile India squad matches.', 'gamepad-2', 4, false, true),
    ('free-fire', 'Free Fire', 'online', 'Clash Squad and Battle Royale matches.', 'gamepad-2', 4, false, true),
    ('valorant', 'Valorant', 'online', '5v5 tactical shooter squads.', 'crosshair', 5, false, true),
    ('minecraft', 'Minecraft', 'online', 'Survival and multiplayer server sessions.', 'blocks', 4, false, true),
    ('fortnite', 'Fortnite', 'online', 'Zero Build and Battle Royale squads.', 'gamepad-2', 4, false, true)
) AS v(slug, name, cat_slug, description, icon_name, default_players, requires_physical_location, supports_gaming_id)
JOIN cats c ON c.slug = v.cat_slug
ON CONFLICT (slug) DO NOTHING;
