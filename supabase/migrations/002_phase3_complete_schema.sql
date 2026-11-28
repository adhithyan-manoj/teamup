-- Phase 3: Complete Normalized Database Schema for TeamUp
-- Tables: area_proximity, meeting_places, meeting_place_games,
--         player_availability, gaming_profiles,
--         matches, match_participants, match_invitations, match_join_requests, match_waitlists, match_session_details,
--         friendships, communities, community_members,
--         conversations, conversation_members, messages, notifications,
--         blocked_users, user_reports

-- 1. Area Proximity
CREATE TABLE IF NOT EXISTS public.area_proximity (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  area_id_1 UUID NOT NULL REFERENCES public.areas(id) ON DELETE CASCADE,
  area_id_2 UUID NOT NULL REFERENCES public.areas(id) ON DELETE CASCADE,
  proximity_score NUMERIC(3,2) NOT NULL CHECK (proximity_score >= 0.0 AND proximity_score <= 1.0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (area_id_1, area_id_2)
);

-- 2. Meeting Places (Gathering points; NOT bookable venues)
CREATE TABLE IF NOT EXISTS public.meeting_places (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  area_id UUID NOT NULL REFERENCES public.areas(id) ON DELETE CASCADE,
  place_type TEXT NOT NULL CHECK (place_type IN ('turf', 'ground', 'court', 'park', 'community_centre')),
  address TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Meeting Place Compatible Games
CREATE TABLE IF NOT EXISTS public.meeting_place_games (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  meeting_place_id UUID NOT NULL REFERENCES public.meeting_places(id) ON DELETE CASCADE,
  game_id UUID NOT NULL REFERENCES public.games(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (meeting_place_id, game_id)
);

-- 4. Player Availability (Instant & Scheduled)
CREATE TABLE IF NOT EXISTS public.player_availability (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  availability_type TEXT NOT NULL CHECK (availability_type IN ('instant', 'scheduled')),
  day_of_week SMALLINT CHECK (day_of_week BETWEEN 0 AND 6), -- 0=Sunday, 6=Saturday (for scheduled)
  start_time TIME,                                          -- for scheduled
  end_time TIME,                                            -- for scheduled
  expires_at TIMESTAMPTZ,                                   -- for instant 'Available Now'
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 5. Gaming Profiles (Online gamer IDs / handles)
CREATE TABLE IF NOT EXISTS public.gaming_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  game_id UUID NOT NULL REFERENCES public.games(id) ON DELETE CASCADE,
  in_game_name TEXT NOT NULL,
  player_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (profile_id, game_id)
);

-- 6. Matches
CREATE TABLE IF NOT EXISTS public.matches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organizer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  game_id UUID NOT NULL REFERENCES public.games(id) ON DELETE RESTRICT,
  meeting_place_id UUID REFERENCES public.meeting_places(id) ON DELETE SET NULL, -- NULL for online
  match_date DATE NOT NULL,
  start_time TIME NOT NULL,
  duration_minutes INTEGER NOT NULL DEFAULT 60 CHECK (duration_minutes >= 15 AND duration_minutes <= 480),
  total_capacity INTEGER NOT NULL CHECK (total_capacity >= 2),
  guest_count INTEGER NOT NULL DEFAULT 0 CHECK (guest_count >= 0),
  joining_method TEXT NOT NULL DEFAULT 'open' CHECK (joining_method IN ('open', 'approval', 'private')),
  status TEXT NOT NULL DEFAULT 'recruiting' CHECK (status IN ('recruiting', 'full', 'completed', 'cancelled', 'ended')),
  preferred_language_id UUID REFERENCES public.languages(id) ON DELETE SET NULL,
  skill_level TEXT CHECK (skill_level IN ('beginner', 'intermediate', 'advanced')),
  playing_style TEXT CHECK (playing_style IN ('casual', 'competitive')),
  additional_instructions TEXT,
  first_filled_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 7. Match Participants (Confirmed authenticated players)
CREATE TABLE IF NOT EXISTS public.match_participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  match_id UUID NOT NULL REFERENCES public.matches(id) ON DELETE CASCADE,
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'cancelled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (match_id, profile_id)
);

-- 8. Match Invitations
CREATE TABLE IF NOT EXISTS public.match_invitations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  match_id UUID NOT NULL REFERENCES public.matches(id) ON DELETE CASCADE,
  inviter_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  invitee_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  responded_at TIMESTAMPTZ,
  UNIQUE (match_id, invitee_id)
);

-- 9. Match Join Requests (For approval-based matches)
CREATE TABLE IF NOT EXISTS public.match_join_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  match_id UUID NOT NULL REFERENCES public.matches(id) ON DELETE CASCADE,
  applicant_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected')),
  message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  responded_at TIMESTAMPTZ,
  UNIQUE (match_id, applicant_id)
);

-- 10. Match Waitlists
CREATE TABLE IF NOT EXISTS public.match_waitlists (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  match_id UUID NOT NULL REFERENCES public.matches(id) ON DELETE CASCADE,
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  position INTEGER NOT NULL DEFAULT 1,
  status TEXT NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'offered', 'accepted', 'left')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (match_id, profile_id)
);

-- 11. Match Session Details (Online game private room info; NEVER exposed publicly)
CREATE TABLE IF NOT EXISTS public.match_session_details (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  match_id UUID NOT NULL UNIQUE REFERENCES public.matches(id) ON DELETE CASCADE,
  room_code TEXT,
  room_password TEXT,
  joining_instructions TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 12. Friendships
CREATE TABLE IF NOT EXISTS public.friendships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  requester_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  addressee_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (requester_id != addressee_id),
  UNIQUE (requester_id, addressee_id)
);

-- 13. Communities
CREATE TABLE IF NOT EXISTS public.communities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  game_id UUID NOT NULL REFERENCES public.games(id) ON DELETE RESTRICT,
  creator_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  image_url TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 14. Community Members
CREATE TABLE IF NOT EXISTS public.community_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  community_id UUID NOT NULL REFERENCES public.communities(id) ON DELETE CASCADE,
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('creator', 'member')),
  joined_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (community_id, profile_id)
);

-- 15. Conversations (Single unified conversation model for Direct, Match, Community)
CREATE TABLE IF NOT EXISTS public.conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_type TEXT NOT NULL CHECK (conversation_type IN ('direct', 'match', 'community')),
  match_id UUID REFERENCES public.matches(id) ON DELETE CASCADE,
  community_id UUID REFERENCES public.communities(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 16. Conversation Members
CREATE TABLE IF NOT EXISTS public.conversation_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID NOT NULL REFERENCES public.conversations(id) ON DELETE CASCADE,
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  joined_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_read_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (conversation_id, profile_id)
);

-- 17. Messages
CREATE TABLE IF NOT EXISTS public.messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID NOT NULL REFERENCES public.conversations(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 18. Notifications
CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recipient_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  actor_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  data JSONB DEFAULT '{}'::jsonb,
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 19. Blocked Users
CREATE TABLE IF NOT EXISTS public.blocked_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  blocker_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  blocked_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (blocker_id != blocked_id),
  UNIQUE (blocker_id, blocked_id)
);

-- 20. User Reports
CREATE TABLE IF NOT EXISTS public.user_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reporter_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  reported_profile_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  match_id UUID REFERENCES public.matches(id) ON DELETE SET NULL,
  community_id UUID REFERENCES public.communities(id) ON DELETE SET NULL,
  reason TEXT NOT NULL,
  details TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'dismissed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_meeting_places_area ON public.meeting_places(area_id);
CREATE INDEX IF NOT EXISTS idx_meeting_place_games_place ON public.meeting_place_games(meeting_place_id);
CREATE INDEX IF NOT EXISTS idx_meeting_place_games_game ON public.meeting_place_games(game_id);
CREATE INDEX IF NOT EXISTS idx_player_avail_profile ON public.player_availability(profile_id);
CREATE INDEX IF NOT EXISTS idx_gaming_profiles_profile ON public.gaming_profiles(profile_id);
CREATE INDEX IF NOT EXISTS idx_matches_organizer ON public.matches(organizer_id);
CREATE INDEX IF NOT EXISTS idx_matches_game ON public.matches(game_id);
CREATE INDEX IF NOT EXISTS idx_matches_status ON public.matches(status);
CREATE INDEX IF NOT EXISTS idx_matches_date ON public.matches(match_date);
CREATE INDEX IF NOT EXISTS idx_participants_match ON public.match_participants(match_id);
CREATE INDEX IF NOT EXISTS idx_participants_profile ON public.match_participants(profile_id);
CREATE INDEX IF NOT EXISTS idx_invitations_match ON public.match_invitations(match_id);
CREATE INDEX IF NOT EXISTS idx_invitations_invitee ON public.match_invitations(invitee_id);
CREATE INDEX IF NOT EXISTS idx_join_requests_match ON public.match_join_requests(match_id);
CREATE INDEX IF NOT EXISTS idx_waitlists_match ON public.match_waitlists(match_id);
CREATE INDEX IF NOT EXISTS idx_friendships_user ON public.friendships(requester_id, addressee_id);
CREATE INDEX IF NOT EXISTS idx_community_members_comm ON public.community_members(community_id);
CREATE INDEX IF NOT EXISTS idx_community_members_prof ON public.community_members(profile_id);
CREATE INDEX IF NOT EXISTS idx_conversations_match ON public.conversations(match_id);
CREATE INDEX IF NOT EXISTS idx_conversations_comm ON public.conversations(community_id);
CREATE INDEX IF NOT EXISTS idx_conv_members_conv ON public.conversation_members(conversation_id);
CREATE INDEX IF NOT EXISTS idx_conv_members_prof ON public.conversation_members(profile_id);
CREATE INDEX IF NOT EXISTS idx_messages_conv ON public.messages(conversation_id);
CREATE INDEX IF NOT EXISTS idx_messages_sender ON public.messages(sender_id);
CREATE INDEX IF NOT EXISTS idx_notifications_recipient ON public.notifications(recipient_id);
CREATE INDEX IF NOT EXISTS idx_blocked_users ON public.blocked_users(blocker_id, blocked_id);

-- Attach update triggers
DROP TRIGGER IF EXISTS trg_meeting_places_updated_at ON public.meeting_places;
CREATE TRIGGER trg_meeting_places_updated_at
  BEFORE UPDATE ON public.meeting_places
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_player_avail_updated_at ON public.player_availability;
CREATE TRIGGER trg_player_avail_updated_at
  BEFORE UPDATE ON public.player_availability
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_matches_updated_at ON public.matches;
CREATE TRIGGER trg_matches_updated_at
  BEFORE UPDATE ON public.matches
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_match_participants_updated_at ON public.match_participants;
CREATE TRIGGER trg_match_participants_updated_at
  BEFORE UPDATE ON public.match_participants
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_communities_updated_at ON public.communities;
CREATE TRIGGER trg_communities_updated_at
  BEFORE UPDATE ON public.communities
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_user_reports_updated_at ON public.user_reports;
CREATE TRIGGER trg_user_reports_updated_at
  BEFORE UPDATE ON public.user_reports
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Atomic capacity helper function: returns occupied count
CREATE OR REPLACE FUNCTION public.get_match_occupied_count(p_match_id UUID)
RETURNS INTEGER AS $$
DECLARE
  v_guest_count INTEGER := 0;
  v_confirmed_players INTEGER := 0;
BEGIN
  SELECT guest_count INTO v_guest_count FROM public.matches WHERE id = p_match_id;
  SELECT COUNT(*)::INTEGER INTO v_confirmed_players
    FROM public.match_participants
    WHERE match_id = p_match_id AND status = 'confirmed';
  RETURN COALESCE(v_guest_count, 0) + COALESCE(v_confirmed_players, 0);
END;
$$ LANGUAGE plpgsql STABLE;

-- Atomic Match Join Function (Prevents race conditions)
CREATE OR REPLACE FUNCTION public.join_match_atomic(
  p_match_id UUID,
  p_profile_id UUID
)
RETURNS JSONB AS $$
DECLARE
  v_match RECORD;
  v_occupied INTEGER;
BEGIN
  -- Lock the match row for update
  SELECT * INTO v_match
  FROM public.matches
  WHERE id = p_match_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RETURN jsonb_build_object('success', false, 'error', 'Match not found');
  END IF;

  IF v_match.status NOT IN ('recruiting') THEN
    RETURN jsonb_build_object('success', false, 'error', 'Match is not currently recruiting');
  END IF;

  -- Check already joined
  IF EXISTS (
    SELECT 1 FROM public.match_participants
    WHERE match_id = p_match_id AND profile_id = p_profile_id AND status = 'confirmed'
  ) THEN
    RETURN jsonb_build_object('success', false, 'error', 'Player already in match');
  END IF;

  v_occupied := public.get_match_occupied_count(p_match_id);

  IF v_occupied >= v_match.total_capacity THEN
    RETURN jsonb_build_object('success', false, 'error', 'Match capacity reached');
  END IF;

  -- Insert or update participant
  INSERT INTO public.match_participants (match_id, profile_id, status)
  VALUES (p_match_id, p_profile_id, 'confirmed')
  ON CONFLICT (match_id, profile_id)
  DO UPDATE SET status = 'confirmed', updated_at = now();

  -- Recalculate occupied
  v_occupied := v_occupied + 1;
  IF v_occupied >= v_match.total_capacity THEN
    UPDATE public.matches
    SET status = 'full',
        first_filled_at = COALESCE(first_filled_at, now()),
        updated_at = now()
    WHERE id = p_match_id;
  END IF;

  RETURN jsonb_build_object('success', true, 'occupied', v_occupied, 'capacity', v_match.total_capacity);
END;
$$ LANGUAGE plpgsql;

-- Enable RLS on all Phase 3 tables
ALTER TABLE public.area_proximity ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meeting_places ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meeting_place_games ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.player_availability ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gaming_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.match_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.match_invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.match_join_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.match_waitlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.match_session_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.friendships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.communities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversation_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blocked_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_reports ENABLE ROW LEVEL SECURITY;

-- Reference Tables Policies
DROP POLICY IF EXISTS "Anyone can read area proximity" ON public.area_proximity;
CREATE POLICY "Anyone can read area proximity" ON public.area_proximity FOR SELECT USING (true);

DROP POLICY IF EXISTS "Anyone can read meeting places" ON public.meeting_places;
CREATE POLICY "Anyone can read meeting places" ON public.meeting_places FOR SELECT USING (is_active = true);

DROP POLICY IF EXISTS "Anyone can read meeting place games" ON public.meeting_place_games;
CREATE POLICY "Anyone can read meeting place games" ON public.meeting_place_games FOR SELECT USING (true);

-- Player Availability Policies
DROP POLICY IF EXISTS "Authenticated users can read player availability" ON public.player_availability;
CREATE POLICY "Authenticated users can read player availability"
  ON public.player_availability FOR SELECT TO authenticated USING (true);

DROP POLICY IF EXISTS "Users manage their own availability" ON public.player_availability;
CREATE POLICY "Users manage their own availability"
  ON public.player_availability FOR ALL TO authenticated
  USING (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = player_availability.profile_id AND p.clerk_user_id = (auth.jwt() ->> 'sub'))
  )
  WITH CHECK (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = player_availability.profile_id AND p.clerk_user_id = (auth.jwt() ->> 'sub'))
  );

-- Gaming Profiles Policies
DROP POLICY IF EXISTS "Authenticated users can read gaming profiles" ON public.gaming_profiles;
CREATE POLICY "Authenticated users can read gaming profiles"
  ON public.gaming_profiles FOR SELECT TO authenticated USING (true);

DROP POLICY IF EXISTS "Users manage their own gaming profiles" ON public.gaming_profiles;
CREATE POLICY "Users manage their own gaming profiles"
  ON public.gaming_profiles FOR ALL TO authenticated
  USING (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = gaming_profiles.profile_id AND p.clerk_user_id = (auth.jwt() ->> 'sub'))
  )
  WITH CHECK (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = gaming_profiles.profile_id AND p.clerk_user_id = (auth.jwt() ->> 'sub'))
  );

-- Matches Policies
DROP POLICY IF EXISTS "Authenticated users can read public matches" ON public.matches;
CREATE POLICY "Authenticated users can read public matches"
  ON public.matches FOR SELECT TO authenticated
  USING (
    joining_method != 'private'
    OR organizer_id = (SELECT id FROM public.profiles WHERE clerk_user_id = (auth.jwt() ->> 'sub'))
    OR EXISTS (SELECT 1 FROM public.match_participants mp WHERE mp.match_id = matches.id AND mp.profile_id = (SELECT id FROM public.profiles WHERE clerk_user_id = (auth.jwt() ->> 'sub')))
    OR EXISTS (SELECT 1 FROM public.match_invitations mi WHERE mi.match_id = matches.id AND mi.invitee_id = (SELECT id FROM public.profiles WHERE clerk_user_id = (auth.jwt() ->> 'sub')))
  );

-- Match Session Details (Sensitive lobby details - only organizer and confirmed participants)
DROP POLICY IF EXISTS "Only confirmed participants can read session details" ON public.match_session_details;
CREATE POLICY "Only confirmed participants can read session details"
  ON public.match_session_details FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.matches m
      WHERE m.id = match_session_details.match_id
        AND (
          m.organizer_id = (SELECT id FROM public.profiles WHERE clerk_user_id = (auth.jwt() ->> 'sub'))
          OR EXISTS (
            SELECT 1 FROM public.match_participants mp
            WHERE mp.match_id = m.id
              AND mp.profile_id = (SELECT id FROM public.profiles WHERE clerk_user_id = (auth.jwt() ->> 'sub'))
              AND mp.status = 'confirmed'
          )
        )
    )
  );

-- Social & Messaging Basic RLS
DROP POLICY IF EXISTS "Users can read their own conversations" ON public.conversations;
CREATE POLICY "Users can read their own conversations"
  ON public.conversations FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.conversation_members cm
      WHERE cm.conversation_id = conversations.id
        AND cm.profile_id = (SELECT id FROM public.profiles WHERE clerk_user_id = (auth.jwt() ->> 'sub'))
    )
  );

DROP POLICY IF EXISTS "Users can read messages in their conversations" ON public.messages;
CREATE POLICY "Users can read messages in their conversations"
  ON public.messages FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.conversation_members cm
      WHERE cm.conversation_id = messages.conversation_id
        AND cm.profile_id = (SELECT id FROM public.profiles WHERE clerk_user_id = (auth.jwt() ->> 'sub'))
    )
  );

DROP POLICY IF EXISTS "Users can read their own notifications" ON public.notifications;
CREATE POLICY "Users can read their own notifications"
  ON public.notifications FOR SELECT TO authenticated
  USING (
    recipient_id = (SELECT id FROM public.profiles WHERE clerk_user_id = (auth.jwt() ->> 'sub'))
  );
