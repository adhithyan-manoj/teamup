-- Migration 011: Phase 8 Social, Communities & Match Waitlist RLS and helpers

-- 1. Friendships Policies
DROP POLICY IF EXISTS "Enable read for friendships" ON public.friendships;
CREATE POLICY "Enable read for friendships" ON public.friendships FOR SELECT USING (true);

DROP POLICY IF EXISTS "Enable insert for friendships" ON public.friendships;
CREATE POLICY "Enable insert for friendships" ON public.friendships FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Enable update for friendships" ON public.friendships;
CREATE POLICY "Enable update for friendships" ON public.friendships FOR UPDATE USING (true);

DROP POLICY IF EXISTS "Enable delete for friendships" ON public.friendships;
CREATE POLICY "Enable delete for friendships" ON public.friendships FOR DELETE USING (true);

-- 2. Communities Policies
DROP POLICY IF EXISTS "Enable read for communities" ON public.communities;
CREATE POLICY "Enable read for communities" ON public.communities FOR SELECT USING (true);

DROP POLICY IF EXISTS "Enable insert for communities" ON public.communities;
CREATE POLICY "Enable insert for communities" ON public.communities FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Enable update for communities" ON public.communities;
CREATE POLICY "Enable update for communities" ON public.communities FOR UPDATE USING (true);

DROP POLICY IF EXISTS "Enable delete for communities" ON public.communities;
CREATE POLICY "Enable delete for communities" ON public.communities FOR DELETE USING (true);

-- 3. Community Members Policies
DROP POLICY IF EXISTS "Enable read for community_members" ON public.community_members;
CREATE POLICY "Enable read for community_members" ON public.community_members FOR SELECT USING (true);

DROP POLICY IF EXISTS "Enable insert for community_members" ON public.community_members;
CREATE POLICY "Enable insert for community_members" ON public.community_members FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Enable update for community_members" ON public.community_members;
CREATE POLICY "Enable update for community_members" ON public.community_members FOR UPDATE USING (true);

DROP POLICY IF EXISTS "Enable delete for community_members" ON public.community_members;
CREATE POLICY "Enable delete for community_members" ON public.community_members FOR DELETE USING (true);

-- 4. Match Waitlists Policies
DROP POLICY IF EXISTS "Enable read for match_waitlists" ON public.match_waitlists;
CREATE POLICY "Enable read for match_waitlists" ON public.match_waitlists FOR SELECT USING (true);

DROP POLICY IF EXISTS "Enable insert for match_waitlists" ON public.match_waitlists;
CREATE POLICY "Enable insert for match_waitlists" ON public.match_waitlists FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Enable update for match_waitlists" ON public.match_waitlists;
CREATE POLICY "Enable update for match_waitlists" ON public.match_waitlists FOR UPDATE USING (true);

DROP POLICY IF EXISTS "Enable delete for match_waitlists" ON public.match_waitlists;
CREATE POLICY "Enable delete for match_waitlists" ON public.match_waitlists FOR DELETE USING (true);

-- 5. Atomic Waitlist Promotion Function
CREATE OR REPLACE FUNCTION public.promote_from_waitlist_atomic(
  p_match_id UUID,
  p_profile_id UUID
)
RETURNS JSONB AS $$
DECLARE
  v_match RECORD;
  v_occupied INTEGER;
BEGIN
  -- Lock match row
  SELECT * INTO v_match
  FROM public.matches
  WHERE id = p_match_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RETURN jsonb_build_object('success', false, 'error', 'Match not found');
  END IF;

  v_occupied := public.get_match_occupied_count(p_match_id);

  IF v_occupied >= v_match.total_capacity THEN
    RETURN jsonb_build_object('success', false, 'error', 'Match has no open slots for replacement');
  END IF;

  -- Add to match participants as confirmed
  INSERT INTO public.match_participants (match_id, profile_id, status)
  VALUES (p_match_id, p_profile_id, 'confirmed')
  ON CONFLICT (match_id, profile_id)
  DO UPDATE SET status = 'confirmed', updated_at = now();

  -- Update waitlist status
  UPDATE public.match_waitlists
  SET status = 'accepted', updated_at = now()
  WHERE match_id = p_match_id AND profile_id = p_profile_id;

  -- Recalculate occupied
  v_occupied := v_occupied + 1;
  IF v_occupied >= v_match.total_capacity THEN
    UPDATE public.matches
    SET status = 'full', updated_at = now()
    WHERE id = p_match_id;
  ELSE
    UPDATE public.matches
    SET status = 'recruiting', updated_at = now()
    WHERE id = p_match_id;
  END IF;

  RETURN jsonb_build_object('success', true, 'occupied', v_occupied, 'capacity', v_match.total_capacity);
END;
$$ LANGUAGE plpgsql;
