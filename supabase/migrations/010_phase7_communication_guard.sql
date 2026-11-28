-- Migration 010: Phase 7 Communication Guard & Realtime configuration
-- 1. Function & Trigger: Adult-Minor Message Guard
CREATE OR REPLACE FUNCTION public.check_adult_minor_message_guard()
RETURNS TRIGGER AS $$
DECLARE
  v_conv_type TEXT;
  v_sender_age TEXT;
  v_other_age TEXT;
  v_other_profile_id UUID;
  v_is_blocked BOOLEAN;
BEGIN
  -- Only enforce for direct conversations
  SELECT conversation_type INTO v_conv_type
  FROM public.conversations
  WHERE id = NEW.conversation_id;

  IF v_conv_type = 'direct' THEN
    -- Get sender's age group
    SELECT age_group INTO v_sender_age
    FROM public.profiles
    WHERE id = NEW.sender_id;

    -- Get other member in this direct conversation
    SELECT cm.profile_id, p.age_group INTO v_other_profile_id, v_other_age
    FROM public.conversation_members cm
    JOIN public.profiles p ON p.id = cm.profile_id
    WHERE cm.conversation_id = NEW.conversation_id
      AND cm.profile_id != NEW.sender_id
    LIMIT 1;

    -- If both age groups are known, ensure no adult-minor interaction
    IF v_sender_age IS NOT NULL AND v_other_age IS NOT NULL THEN
      IF (v_sender_age = 'below_18' AND v_other_age = '18_and_above') OR
         (v_sender_age = '18_and_above' AND v_other_age = 'below_18') THEN
        RAISE EXCEPTION 'Adult-minor direct messaging is strictly prohibited for safety.';
      END IF;
    END IF;

    -- Check if either user has blocked the other
    IF v_other_profile_id IS NOT NULL THEN
      SELECT EXISTS (
        SELECT 1 FROM public.blocked_users
        WHERE (blocker_id = NEW.sender_id AND blocked_id = v_other_profile_id)
           OR (blocker_id = v_other_profile_id AND blocked_id = NEW.sender_id)
      ) INTO v_is_blocked;

      IF v_is_blocked THEN
        RAISE EXCEPTION 'Cannot send message: User is blocked.';
      END IF;
    END IF;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_check_adult_minor_message_guard ON public.messages;
CREATE TRIGGER trg_check_adult_minor_message_guard
  BEFORE INSERT ON public.messages
  FOR EACH ROW
  EXECUTE FUNCTION public.check_adult_minor_message_guard();

-- 2. Function & Trigger: Adult-Minor Conversation Member Guard
CREATE OR REPLACE FUNCTION public.check_adult_minor_member_guard()
RETURNS TRIGGER AS $$
DECLARE
  v_conv_type TEXT;
  v_new_age TEXT;
  v_existing_age TEXT;
BEGIN
  SELECT conversation_type INTO v_conv_type
  FROM public.conversations
  WHERE id = NEW.conversation_id;

  IF v_conv_type = 'direct' THEN
    SELECT age_group INTO v_new_age
    FROM public.profiles
    WHERE id = NEW.profile_id;

    SELECT p.age_group INTO v_existing_age
    FROM public.conversation_members cm
    JOIN public.profiles p ON p.id = cm.profile_id
    WHERE cm.conversation_id = NEW.conversation_id
      AND cm.profile_id != NEW.profile_id
    LIMIT 1;

    IF v_new_age IS NOT NULL AND v_existing_age IS NOT NULL THEN
      IF (v_new_age = 'below_18' AND v_existing_age = '18_and_above') OR
         (v_new_age = '18_and_above' AND v_existing_age = 'below_18') THEN
        RAISE EXCEPTION 'Adult-minor direct conversations are strictly prohibited for safety.';
      END IF;
    END IF;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_check_adult_minor_member_guard ON public.conversation_members;
CREATE TRIGGER trg_check_adult_minor_member_guard
  BEFORE INSERT ON public.conversation_members
  FOR EACH ROW
  EXECUTE FUNCTION public.check_adult_minor_member_guard();

-- 3. Update conversation updated_at when a message is added
CREATE OR REPLACE FUNCTION public.touch_conversation_on_message()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.conversations
  SET updated_at = now()
  WHERE id = NEW.conversation_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_touch_conversation_on_message ON public.messages;
CREATE TRIGGER trg_touch_conversation_on_message
  AFTER INSERT ON public.messages
  FOR EACH ROW
  EXECUTE FUNCTION public.touch_conversation_on_message();

-- 4. Enable Supabase Realtime publication for messaging & notifications
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables 
    WHERE pubname = 'supabase_realtime' AND tablename = 'messages'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.messages;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables 
    WHERE pubname = 'supabase_realtime' AND tablename = 'conversations'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.conversations;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables 
    WHERE pubname = 'supabase_realtime' AND tablename = 'conversation_members'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.conversation_members;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables 
    WHERE pubname = 'supabase_realtime' AND tablename = 'notifications'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications;
  END IF;
END $$;

-- 5. RLS Policies for Communication Tables
DROP POLICY IF EXISTS "Enable read for conversations" ON public.conversations;
CREATE POLICY "Enable read for conversations" ON public.conversations FOR SELECT USING (true);

DROP POLICY IF EXISTS "Enable insert for conversations" ON public.conversations;
CREATE POLICY "Enable insert for conversations" ON public.conversations FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Enable update for conversations" ON public.conversations;
CREATE POLICY "Enable update for conversations" ON public.conversations FOR UPDATE USING (true);

DROP POLICY IF EXISTS "Enable read for conversation_members" ON public.conversation_members;
CREATE POLICY "Enable read for conversation_members" ON public.conversation_members FOR SELECT USING (true);

DROP POLICY IF EXISTS "Enable insert for conversation_members" ON public.conversation_members;
CREATE POLICY "Enable insert for conversation_members" ON public.conversation_members FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Enable update for conversation_members" ON public.conversation_members;
CREATE POLICY "Enable update for conversation_members" ON public.conversation_members FOR UPDATE USING (true);

DROP POLICY IF EXISTS "Enable delete for conversation_members" ON public.conversation_members;
CREATE POLICY "Enable delete for conversation_members" ON public.conversation_members FOR DELETE USING (true);

DROP POLICY IF EXISTS "Enable read for messages" ON public.messages;
CREATE POLICY "Enable read for messages" ON public.messages FOR SELECT USING (true);

DROP POLICY IF EXISTS "Enable insert for messages" ON public.messages;
CREATE POLICY "Enable insert for messages" ON public.messages FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Enable read for notifications" ON public.notifications;
CREATE POLICY "Enable read for notifications" ON public.notifications FOR SELECT USING (true);

DROP POLICY IF EXISTS "Enable insert for notifications" ON public.notifications;
CREATE POLICY "Enable insert for notifications" ON public.notifications FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Enable update for notifications" ON public.notifications;
CREATE POLICY "Enable update for notifications" ON public.notifications FOR UPDATE USING (true);

DROP POLICY IF EXISTS "Enable all for blocked_users" ON public.blocked_users;
CREATE POLICY "Enable all for blocked_users" ON public.blocked_users FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Enable all for user_reports" ON public.user_reports;
CREATE POLICY "Enable all for user_reports" ON public.user_reports FOR ALL USING (true) WITH CHECK (true);

