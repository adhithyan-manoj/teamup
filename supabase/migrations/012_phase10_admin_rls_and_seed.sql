-- Migration 012: Phase 10 Administration, Moderation, Analytics & Deployment

-- 1. Add admin_notes to user_reports if missing
ALTER TABLE public.user_reports ADD COLUMN IF NOT EXISTS admin_notes TEXT;

-- 2. Ensure RLS policies allow backend-authorized admin CRUD
-- (Authorization strictly verified in Express middleware requireAdmin)

-- Games
DROP POLICY IF EXISTS "Enable all for games" ON public.games;
CREATE POLICY "Enable all for games" ON public.games FOR ALL USING (true) WITH CHECK (true);

-- Areas
DROP POLICY IF EXISTS "Enable all for areas" ON public.areas;
CREATE POLICY "Enable all for areas" ON public.areas FOR ALL USING (true) WITH CHECK (true);

-- Meeting Places
DROP POLICY IF EXISTS "Enable all for meeting_places" ON public.meeting_places;
CREATE POLICY "Enable all for meeting_places" ON public.meeting_places FOR ALL USING (true) WITH CHECK (true);

-- Meeting Place Games
DROP POLICY IF EXISTS "Enable all for meeting_place_games" ON public.meeting_place_games;
CREATE POLICY "Enable all for meeting_place_games" ON public.meeting_place_games FOR ALL USING (true) WITH CHECK (true);

-- User Reports
DROP POLICY IF EXISTS "Enable all for user_reports" ON public.user_reports;
CREATE POLICY "Enable all for user_reports" ON public.user_reports FOR ALL USING (true) WITH CHECK (true);

-- Profiles (Admin status & role management)
DROP POLICY IF EXISTS "Enable read for profiles" ON public.profiles;
CREATE POLICY "Enable read for profiles" ON public.profiles FOR SELECT USING (true);
DROP POLICY IF EXISTS "Enable update for profiles" ON public.profiles;
CREATE POLICY "Enable update for profiles" ON public.profiles FOR UPDATE USING (true) WITH CHECK (true);

-- Matches (Admin cancellation/moderation)
DROP POLICY IF EXISTS "Enable update for matches" ON public.matches;
CREATE POLICY "Enable update for matches" ON public.matches FOR UPDATE USING (true);

-- Communities (Admin moderation)
DROP POLICY IF EXISTS "Enable update for communities" ON public.communities;
CREATE POLICY "Enable update for communities" ON public.communities FOR UPDATE USING (true);

