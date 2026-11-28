-- TeamUp Phase 3: 150 Fictional Profiles, Availability, Matches & Communities
BEGIN;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'demo_clerk_user_1',
  'Rahul Menon (Demo Host)',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Active organizer for weekend football turfs and evening badminton.',
  true,
  'active',
  true,
  true
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000001', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000001', (SELECT id FROM public.games WHERE slug = 'volleyball'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000001', (SELECT id FROM public.games WHERE slug = 'football'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000001', (SELECT id FROM public.games WHERE slug = 'pool'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000001', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000001', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000001', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000001', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000001', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000001', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Rahul_MINECRAFT', '236143206')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000002',
  'demo_clerk_user_2',
  'Ananya Nair (Demo Player)',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'College student at NSS Hindu College; plays badminton and PUBG mobile.',
  true,
  'active',
  true,
  true
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000002', (SELECT id FROM public.games WHERE slug = 'chess'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000002', (SELECT id FROM public.games WHERE slug = 'carrom'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000002', (SELECT id FROM public.games WHERE slug = 'valorant'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000002', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000002', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000002', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000002', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000002', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000002', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Ananya_VALORANT', '822726498')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000003',
  'demo_clerk_user_3',
  'Abhishek Varma (Demo Player)',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Casual cricket batsman and weekend Valorant player.',
  true,
  'active',
  true,
  true
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000003', (SELECT id FROM public.games WHERE slug = 'chess'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000003', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000003', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000003', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000003', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000003', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000003', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000003', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Abhishek_FORTNITE', '851271587')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000003', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Abhishek_MINECRAFT', '121952412')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000004',
  'demo_clerk_user_4',
  'Sneha Kurian (Demo Player)',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Recreational chess and table tennis player in Changanassery.',
  true,
  'active',
  true,
  true
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000004', (SELECT id FROM public.games WHERE slug = 'valorant'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000004', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000004', (SELECT id FROM public.games WHERE slug = 'chess'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000004', (SELECT id FROM public.games WHERE slug = 'badminton'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000004', (SELECT id FROM public.games WHERE slug = 'tennis'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000004', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000004', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000004', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000004', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000004', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Sneha_VALORANT', '170616999')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000004', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Sneha_FORTNITE', '122498146')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000005',
  'demo_clerk_user_5',
  'Rohan Joseph (Demo Player)',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Passionate football goalkeeper and BGMI squad leader.',
  true,
  'active',
  true,
  true
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000005', (SELECT id FROM public.games WHERE slug = 'pool'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000005', (SELECT id FROM public.games WHERE slug = 'valorant'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000005', (SELECT id FROM public.games WHERE slug = 'pubg'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000005', (SELECT id FROM public.games WHERE slug = 'chess'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000005', (SELECT id FROM public.games WHERE slug = 'cricket'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000005', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000005', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000005', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000005', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000005', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000005', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000005', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Rohan_VALORANT', '661273292')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000005', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Rohan_PUBG', '852018767')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000006',
  NULL,
  'Parvathy S',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000006', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000006', (SELECT id FROM public.games WHERE slug = 'chess'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000006', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000006', (SELECT id FROM public.games WHERE slug = 'pool'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000006', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000006', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000006', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000006', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000006', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.player_availability (profile_id, availability_type, expires_at)
VALUES ('00000000-0000-0000-0000-000000000006', 'instant', now() + interval '2 hours');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000006', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Parvathy_BGMI', '247845896')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000006', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Parvathy_FORTNITE', '787426322')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000007',
  NULL,
  'Sanjay R',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000007', (SELECT id FROM public.games WHERE slug = 'volleyball'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000007', (SELECT id FROM public.games WHERE slug = 'basketball'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000007', (SELECT id FROM public.games WHERE slug = 'pubg'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000007', (SELECT id FROM public.games WHERE slug = 'carrom'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000007', (SELECT id FROM public.games WHERE slug = 'cricket'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000007', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000007', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000007', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000007', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000007', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000007', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Sanjay_PUBG', '244368701')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000008',
  NULL,
  'Madhavan K',
  'player',
  'below_18',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'School student interested in friendly weekend games and online multiplayer.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000008', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000008', (SELECT id FROM public.games WHERE slug = 'football'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000008', (SELECT id FROM public.games WHERE slug = 'pubg'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000008', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000008', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000008', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000008', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000008', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000008', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000008', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'Madhavan_FREE-FIRE', '446864081')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000008', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Madhavan_PUBG', '621680454')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000008', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Madhavan_MINECRAFT', '381884144')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000009',
  NULL,
  'Gopika Pillai',
  'player',
  'below_18',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'School student interested in friendly weekend games and online multiplayer.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000009', (SELECT id FROM public.games WHERE slug = 'football'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000009', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000009', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000009', (SELECT id FROM public.games WHERE slug = 'valorant'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000009', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000009', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000009', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000009', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000009', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000009', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Gopika_BGMI', '257262879')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000009', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Gopika_FORTNITE', '361443497')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000009', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Gopika_VALORANT', '982176893')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000010',
  NULL,
  'Manju Mathews',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000010', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000010', (SELECT id FROM public.games WHERE slug = 'valorant'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000010', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000010', (SELECT id FROM public.games WHERE slug = 'badminton'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000010', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000010', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000010', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000010', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000010', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000010', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Manju_MINECRAFT', '860238801')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000010', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Manju_VALORANT', '980168136')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000010', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'Manju_FREE-FIRE', '158183143')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000011',
  NULL,
  'Shilpa Panicker',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000011', (SELECT id FROM public.games WHERE slug = 'football'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000011', (SELECT id FROM public.games WHERE slug = 'table-tennis'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000011', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000011', (SELECT id FROM public.games WHERE slug = 'cricket'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000011', (SELECT id FROM public.games WHERE slug = 'valorant'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000011', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000011', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000011', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000011', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000011', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Shilpa_BGMI', '343588952')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000011', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Shilpa_VALORANT', '609539590')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000012',
  NULL,
  'Aswathi Prabhu',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000012', (SELECT id FROM public.games WHERE slug = 'football'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000012', (SELECT id FROM public.games WHERE slug = 'cricket'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000012', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000012', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000012', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000012', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000012', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000012', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000012', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.player_availability (profile_id, availability_type, expires_at)
VALUES ('00000000-0000-0000-0000-000000000012', 'instant', now() + interval '2 hours');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000012', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Aswathi_FORTNITE', '862375646')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000012', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Aswathi_BGMI', '762374321')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000012', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Aswathi_MINECRAFT', '609578294')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000013',
  NULL,
  'Aswathi P',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000013', (SELECT id FROM public.games WHERE slug = 'football'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000013', (SELECT id FROM public.games WHERE slug = 'basketball'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000013', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000013', (SELECT id FROM public.games WHERE slug = 'carrom'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000013', (SELECT id FROM public.games WHERE slug = 'chess'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000013', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000013', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000013', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000013', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000013', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000013', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Aswathi_MINECRAFT', '910296634')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000014',
  NULL,
  'Unnikrishnan Warrier',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000014', (SELECT id FROM public.games WHERE slug = 'carrom'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000014', (SELECT id FROM public.games WHERE slug = 'volleyball'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000014', (SELECT id FROM public.games WHERE slug = 'basketball'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000014', (SELECT id FROM public.games WHERE slug = 'badminton'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000014', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000014', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000014', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000014', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000014', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000015',
  NULL,
  'Neethu Joseph',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000015', (SELECT id FROM public.games WHERE slug = 'chess'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000015', (SELECT id FROM public.games WHERE slug = 'cricket'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000015', (SELECT id FROM public.games WHERE slug = 'basketball'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000015', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000015', (SELECT id FROM public.games WHERE slug = 'volleyball'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000015', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000015', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000015', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000015', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000015', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Neethu_MINECRAFT', '189337979')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000016',
  NULL,
  'Sreerag Chacko',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000016', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000016', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000016', (SELECT id FROM public.games WHERE slug = 'pool'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000016', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000016', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000016', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000016', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000016', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000016', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Sreerag_FORTNITE', '472634533')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000016', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Sreerag_BGMI', '137439760')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000016', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Sreerag_MINECRAFT', '173612418')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000017',
  NULL,
  'Gopika Nair',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000017', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000017', (SELECT id FROM public.games WHERE slug = 'table-tennis'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000017', (SELECT id FROM public.games WHERE slug = 'tennis'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000017', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000017', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000017', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000017', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000017', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000017', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Gopika_MINECRAFT', '233271327')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000018',
  NULL,
  'Ananya Thomas',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000018', (SELECT id FROM public.games WHERE slug = 'football'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000018', (SELECT id FROM public.games WHERE slug = 'cricket'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000018', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000018', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000018', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000018', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000018', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.player_availability (profile_id, availability_type, expires_at)
VALUES ('00000000-0000-0000-0000-000000000018', 'instant', now() + interval '2 hours');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000019',
  NULL,
  'Karthik Mathews',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000019', (SELECT id FROM public.games WHERE slug = 'badminton'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000019', (SELECT id FROM public.games WHERE slug = 'pubg'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000019', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000019', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000019', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000019', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000019', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000019', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000019', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Karthik_PUBG', '119679993')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000019', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Karthik_BGMI', '738434703')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000020',
  NULL,
  'Chithra Babu',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000020', (SELECT id FROM public.games WHERE slug = 'carrom'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000020', (SELECT id FROM public.games WHERE slug = 'basketball'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000020', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000020', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000020', (SELECT id FROM public.games WHERE slug = 'cricket'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000020', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000020', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000020', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000020', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000020', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Chithra_FORTNITE', '978724207')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000020', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Chithra_BGMI', '430164317')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000021',
  NULL,
  'Sebin Chandran',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000021', (SELECT id FROM public.games WHERE slug = 'table-tennis'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000021', (SELECT id FROM public.games WHERE slug = 'football'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000021', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000021', (SELECT id FROM public.games WHERE slug = 'valorant'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000021', (SELECT id FROM public.games WHERE slug = 'badminton'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000021', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000021', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000021', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000021', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000021', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000021', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Sebin_MINECRAFT', '306927008')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000021', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Sebin_VALORANT', '588849007')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000022',
  NULL,
  'Vaisakh Iyer',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000022', (SELECT id FROM public.games WHERE slug = 'badminton'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000022', (SELECT id FROM public.games WHERE slug = 'carrom'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000022', (SELECT id FROM public.games WHERE slug = 'table-tennis'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000022', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000022', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000022', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000022', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000022', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000022', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000022', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'Vaisakh_FREE-FIRE', '786599552')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000023',
  NULL,
  'Geethu Kaimal',
  'player',
  'below_18',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'School student interested in friendly weekend games and online multiplayer.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000023', (SELECT id FROM public.games WHERE slug = 'pubg'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000023', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000023', (SELECT id FROM public.games WHERE slug = 'football'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000023', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000023', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000023', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000023', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000023', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000023', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000023', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Geethu_PUBG', '217186126')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000023', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Geethu_BGMI', '556562657')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000024',
  NULL,
  'Manju Mohan',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000024', (SELECT id FROM public.games WHERE slug = 'badminton'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000024', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000024', (SELECT id FROM public.games WHERE slug = 'valorant'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000024', (SELECT id FROM public.games WHERE slug = 'volleyball'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000024', (SELECT id FROM public.games WHERE slug = 'basketball'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000024', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000024', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000024', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000024', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000024', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.player_availability (profile_id, availability_type, expires_at)
VALUES ('00000000-0000-0000-0000-000000000024', 'instant', now() + interval '2 hours');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000024', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'Manju_FREE-FIRE', '515970501')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000024', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Manju_VALORANT', '341817204')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000025',
  NULL,
  'Bipin Kaimal',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000025', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000025', (SELECT id FROM public.games WHERE slug = 'football'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000025', (SELECT id FROM public.games WHERE slug = 'cricket'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000025', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000025', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000025', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000025', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000025', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000025', 'scheduled', 4, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000025', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000025', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Bipin_BGMI', '700074520')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000025', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Bipin_FORTNITE', '657917574')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000026',
  NULL,
  'Geethu George',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000026', (SELECT id FROM public.games WHERE slug = 'basketball'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000026', (SELECT id FROM public.games WHERE slug = 'volleyball'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000026', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000026', (SELECT id FROM public.games WHERE slug = 'chess'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000026', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000026', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000026', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000026', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000026', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000026', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Geethu_FORTNITE', '449611888')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000027',
  NULL,
  'Sreerag Kaimal',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000027', (SELECT id FROM public.games WHERE slug = 'tennis'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000027', (SELECT id FROM public.games WHERE slug = 'badminton'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000027', (SELECT id FROM public.games WHERE slug = 'pubg'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000027', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000027', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000027', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000027', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000027', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Sreerag_PUBG', '693510264')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000028',
  NULL,
  'Gayathri Menon',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000028', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000028', (SELECT id FROM public.games WHERE slug = 'volleyball'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000028', (SELECT id FROM public.games WHERE slug = 'pool'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000028', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000028', (SELECT id FROM public.games WHERE slug = 'chess'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000028', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000028', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000028', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000028', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000028', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Gayathri_MINECRAFT', '557455010')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000028', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Gayathri_BGMI', '838696063')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000029',
  NULL,
  'Akhil Prabhu',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000029', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000029', (SELECT id FROM public.games WHERE slug = 'football'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000029', (SELECT id FROM public.games WHERE slug = 'cricket'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000029', (SELECT id FROM public.games WHERE slug = 'table-tennis'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000029', (SELECT id FROM public.games WHERE slug = 'pool'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000029', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000029', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000029', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000029', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000029', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000029', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000029', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'Akhil_FREE-FIRE', '624677102')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000030',
  NULL,
  'Sreehari Chandran',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000030', (SELECT id FROM public.games WHERE slug = 'tennis'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000030', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000030', (SELECT id FROM public.games WHERE slug = 'volleyball'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000030', (SELECT id FROM public.games WHERE slug = 'badminton'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000030', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000030', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000030', 'scheduled', 4, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000030', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.player_availability (profile_id, availability_type, expires_at)
VALUES ('00000000-0000-0000-0000-000000000030', 'instant', now() + interval '2 hours');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000030', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Sreehari_FORTNITE', '558485717')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000031',
  NULL,
  'Manoj Mohan',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000031', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000031', (SELECT id FROM public.games WHERE slug = 'volleyball'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000031', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000031', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000031', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000031', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000031', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000031', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'Manoj_FREE-FIRE', '247806566')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000032',
  NULL,
  'Gayathri George',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000032', (SELECT id FROM public.games WHERE slug = 'table-tennis'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000032', (SELECT id FROM public.games WHERE slug = 'tennis'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000032', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000032', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000032', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000032', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000033',
  NULL,
  'Bhadra K',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000033', (SELECT id FROM public.games WHERE slug = 'pool'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000033', (SELECT id FROM public.games WHERE slug = 'chess'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000033', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000033', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000033', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000033', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000033', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000033', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000033', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Bhadra_MINECRAFT', '454287664')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000034',
  NULL,
  'Karthik Das',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000034', (SELECT id FROM public.games WHERE slug = 'cricket'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000034', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000034', (SELECT id FROM public.games WHERE slug = 'football'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000034', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000034', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000034', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000034', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000034', 'scheduled', 4, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000034', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000034', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Karthik_MINECRAFT', '320574710')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000035',
  NULL,
  'Sebin Babu',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000035', (SELECT id FROM public.games WHERE slug = 'football'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000035', (SELECT id FROM public.games WHERE slug = 'badminton'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000035', (SELECT id FROM public.games WHERE slug = 'pubg'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000035', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000035', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000035', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000035', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000035', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000035', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Sebin_PUBG', '242299943')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000036',
  NULL,
  'Sebin Kaimal',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000036', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000036', (SELECT id FROM public.games WHERE slug = 'volleyball'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000036', (SELECT id FROM public.games WHERE slug = 'football'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000036', (SELECT id FROM public.games WHERE slug = 'cricket'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000036', (SELECT id FROM public.games WHERE slug = 'valorant'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000036', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000036', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000036', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000036', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000036', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000036', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.player_availability (profile_id, availability_type, expires_at)
VALUES ('00000000-0000-0000-0000-000000000036', 'instant', now() + interval '2 hours');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000036', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Sebin_FORTNITE', '172027493')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000036', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Sebin_VALORANT', '502542171')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000037',
  NULL,
  'Reshma Chacko',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000037', (SELECT id FROM public.games WHERE slug = 'football'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000037', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000037', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000037', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000037', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000037', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000037', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000037', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Reshma_FORTNITE', '322781884')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000038',
  NULL,
  'Sarath Thomas',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000038', (SELECT id FROM public.games WHERE slug = 'basketball'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000038', (SELECT id FROM public.games WHERE slug = 'chess'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000038', (SELECT id FROM public.games WHERE slug = 'pubg'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000038', (SELECT id FROM public.games WHERE slug = 'cricket'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000038', (SELECT id FROM public.games WHERE slug = 'tennis'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000038', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000038', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000038', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000038', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000038', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000038', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Sarath_PUBG', '953770959')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000039',
  NULL,
  'Aparna Mathews',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000039', (SELECT id FROM public.games WHERE slug = 'volleyball'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000039', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000039', (SELECT id FROM public.games WHERE slug = 'cricket'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000039', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000039', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000039', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000039', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000039', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000039', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000039', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Aparna_FORTNITE', '495114336')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000039', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Aparna_MINECRAFT', '311393436')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000040',
  NULL,
  'Kiran Joseph',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'changanassery-town'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000040', (SELECT id FROM public.games WHERE slug = 'basketball'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000040', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000040', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000040', (SELECT id FROM public.games WHERE slug = 'table-tennis'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000040', (SELECT id FROM public.games WHERE slug = 'tennis'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000040', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000040', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000040', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000040', 'scheduled', 4, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000040', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000040', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Kiran_BGMI', '613615201')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000040', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Kiran_FORTNITE', '572827167')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000041',
  NULL,
  'Arya Das',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000041', (SELECT id FROM public.games WHERE slug = 'basketball'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000041', (SELECT id FROM public.games WHERE slug = 'chess'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000041', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000041', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000041', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000041', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000042',
  NULL,
  'Akhil Mohan',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000042', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000042', (SELECT id FROM public.games WHERE slug = 'tennis'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000042', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000042', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000042', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000042', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000042', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000042', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.player_availability (profile_id, availability_type, expires_at)
VALUES ('00000000-0000-0000-0000-000000000042', 'instant', now() + interval '2 hours');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000042', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Akhil_MINECRAFT', '511701010')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000043',
  NULL,
  'Kavya Shenoy',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000043', (SELECT id FROM public.games WHERE slug = 'tennis'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000043', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000043', (SELECT id FROM public.games WHERE slug = 'chess'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000043', (SELECT id FROM public.games WHERE slug = 'pool'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000043', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000043', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000043', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000043', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000043', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000043', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'Kavya_FREE-FIRE', '825673819')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000044',
  NULL,
  'Vipin Nair',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000044', (SELECT id FROM public.games WHERE slug = 'football'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000044', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000044', (SELECT id FROM public.games WHERE slug = 'volleyball'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000044', (SELECT id FROM public.games WHERE slug = 'badminton'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000044', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000044', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000044', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000044', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000044', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000044', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'Vipin_FREE-FIRE', '167496571')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000045',
  NULL,
  'Sreehari R',
  'player',
  'below_18',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'School student interested in friendly weekend games and online multiplayer.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000045', (SELECT id FROM public.games WHERE slug = 'football'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000045', (SELECT id FROM public.games WHERE slug = 'valorant'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000045', (SELECT id FROM public.games WHERE slug = 'badminton'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000045', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000045', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000045', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000045', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000045', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000045', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000045', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Sreehari_VALORANT', '224819085')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000045', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Sreehari_BGMI', '848631318')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000046',
  NULL,
  'Nayana Nambiar',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000046', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000046', (SELECT id FROM public.games WHERE slug = 'table-tennis'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000046', (SELECT id FROM public.games WHERE slug = 'football'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000046', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000046', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000046', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000046', 'scheduled', 4, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000046', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000046', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Nayana_FORTNITE', '292650392')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000047',
  NULL,
  'Bhavana Philip',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000047', (SELECT id FROM public.games WHERE slug = 'football'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000047', (SELECT id FROM public.games WHERE slug = 'cricket'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000047', (SELECT id FROM public.games WHERE slug = 'pubg'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000047', (SELECT id FROM public.games WHERE slug = 'basketball'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000047', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000047', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000047', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000047', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000047', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Bhavana_PUBG', '584871356')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000048',
  NULL,
  'Athira Nath',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000048', (SELECT id FROM public.games WHERE slug = 'badminton'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000048', (SELECT id FROM public.games WHERE slug = 'cricket'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000048', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000048', (SELECT id FROM public.games WHERE slug = 'volleyball'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000048', (SELECT id FROM public.games WHERE slug = 'pool'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000048', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000048', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000048', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000048', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000048', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.player_availability (profile_id, availability_type, expires_at)
VALUES ('00000000-0000-0000-0000-000000000048', 'instant', now() + interval '2 hours');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000048', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Athira_BGMI', '278845488')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000049',
  NULL,
  'Pranav K',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000049', (SELECT id FROM public.games WHERE slug = 'basketball'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000049', (SELECT id FROM public.games WHERE slug = 'badminton'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000049', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000049', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000049', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000049', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000050',
  NULL,
  'Joel Joseph',
  'player',
  'below_18',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'School student interested in friendly weekend games and online multiplayer.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000050', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000050', (SELECT id FROM public.games WHERE slug = 'badminton'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000050', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000050', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000050', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000050', 'scheduled', 4, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000050', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000050', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Joel_BGMI', '705351878')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000051',
  NULL,
  'Meera Pillai',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000051', (SELECT id FROM public.games WHERE slug = 'cricket'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000051', (SELECT id FROM public.games WHERE slug = 'pool'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000051', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000051', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000051', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000051', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000052',
  NULL,
  'Madhavan Kumar',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000052', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000052', (SELECT id FROM public.games WHERE slug = 'valorant'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000052', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000052', (SELECT id FROM public.games WHERE slug = 'football'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000052', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000052', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000052', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000052', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000052', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000052', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000052', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Madhavan_MINECRAFT', '712822773')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000052', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Madhavan_VALORANT', '898763621')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000052', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Madhavan_FORTNITE', '648915020')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000052', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Madhavan_BGMI', '794295031')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000053',
  NULL,
  'Mathew Philip',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000053', (SELECT id FROM public.games WHERE slug = 'chess'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000053', (SELECT id FROM public.games WHERE slug = 'basketball'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000053', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000053', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000053', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000053', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000054',
  NULL,
  'Keerthana Nath',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000054', (SELECT id FROM public.games WHERE slug = 'badminton'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000054', (SELECT id FROM public.games WHERE slug = 'chess'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000054', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000054', (SELECT id FROM public.games WHERE slug = 'carrom'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000054', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000054', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000054', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000054', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.player_availability (profile_id, availability_type, expires_at)
VALUES ('00000000-0000-0000-0000-000000000054', 'instant', now() + interval '2 hours');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000054', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Keerthana_BGMI', '590258180')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000055',
  NULL,
  'Kalyani Babu',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000055', (SELECT id FROM public.games WHERE slug = 'badminton'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000055', (SELECT id FROM public.games WHERE slug = 'pubg'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000055', (SELECT id FROM public.games WHERE slug = 'chess'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000055', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000055', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000055', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000055', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000055', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000055', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Kalyani_PUBG', '131785607')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000056',
  NULL,
  'Shilpa K',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000056', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000056', (SELECT id FROM public.games WHERE slug = 'carrom'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000056', (SELECT id FROM public.games WHERE slug = 'pubg'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000056', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000056', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000056', 'scheduled', 4, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000056', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000056', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Shilpa_FORTNITE', '284256853')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000056', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Shilpa_PUBG', '822908903')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000057',
  NULL,
  'Deepak Nambiar',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000057', (SELECT id FROM public.games WHERE slug = 'football'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000057', (SELECT id FROM public.games WHERE slug = 'tennis'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000057', (SELECT id FROM public.games WHERE slug = 'cricket'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000057', (SELECT id FROM public.games WHERE slug = 'carrom'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000057', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000057', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000057', 'scheduled', 4, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000057', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000058',
  NULL,
  'Naveen Varghese',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000058', (SELECT id FROM public.games WHERE slug = 'pubg'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000058', (SELECT id FROM public.games WHERE slug = 'football'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000058', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000058', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000058', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000058', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000058', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000058', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000058', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Naveen_PUBG', '368327004')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000058', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Naveen_BGMI', '323742673')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000059',
  NULL,
  'Arya P',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000059', (SELECT id FROM public.games WHERE slug = 'volleyball'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000059', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000059', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000059', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000059', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000059', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000059', 'scheduled', 4, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000059', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000059', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'Arya_FREE-FIRE', '935249110')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000060',
  NULL,
  'Sreerag Nath',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000060', (SELECT id FROM public.games WHERE slug = 'valorant'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000060', (SELECT id FROM public.games WHERE slug = 'volleyball'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000060', (SELECT id FROM public.games WHERE slug = 'carrom'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000060', (SELECT id FROM public.games WHERE slug = 'basketball'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000060', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000060', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000060', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000060', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000060', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.player_availability (profile_id, availability_type, expires_at)
VALUES ('00000000-0000-0000-0000-000000000060', 'instant', now() + interval '2 hours');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000060', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Sreerag_VALORANT', '269923252')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000060', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Sreerag_FORTNITE', '751671675')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000061',
  NULL,
  'Nandhu Babu',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000061', (SELECT id FROM public.games WHERE slug = 'valorant'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000061', (SELECT id FROM public.games WHERE slug = 'table-tennis'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000061', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000061', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000061', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000061', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000061', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Nandhu_VALORANT', '130341421')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000062',
  NULL,
  'Manju Prabhu',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000062', (SELECT id FROM public.games WHERE slug = 'badminton'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000062', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000062', (SELECT id FROM public.games WHERE slug = 'valorant'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000062', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000062', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000062', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000062', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000062', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000062', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Manju_FORTNITE', '182632548')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000062', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Manju_VALORANT', '321732115')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000063',
  NULL,
  'Antony Kurian',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000063', (SELECT id FROM public.games WHERE slug = 'football'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000063', (SELECT id FROM public.games WHERE slug = 'pubg'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000063', (SELECT id FROM public.games WHERE slug = 'badminton'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000063', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000063', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000063', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000063', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000063', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000063', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Antony_PUBG', '673277125')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000063', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'Antony_FREE-FIRE', '899144767')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000064',
  NULL,
  'Abhishek Nath',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000064', (SELECT id FROM public.games WHERE slug = 'football'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000064', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000064', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000064', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000064', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000064', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000064', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Abhishek_FORTNITE', '810522110')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000065',
  NULL,
  'Arun S',
  'player',
  'below_18',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'School student interested in friendly weekend games and online multiplayer.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000065', (SELECT id FROM public.games WHERE slug = 'valorant'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000065', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000065', (SELECT id FROM public.games WHERE slug = 'badminton'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000065', (SELECT id FROM public.games WHERE slug = 'pubg'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000065', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000065', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000065', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000065', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000065', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Arun_VALORANT', '403856046')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000065', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'Arun_FREE-FIRE', '846807047')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000065', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Arun_PUBG', '459075784')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000066',
  NULL,
  'Nithin Shenoy',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000066', (SELECT id FROM public.games WHERE slug = 'cricket'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000066', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000066', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000066', (SELECT id FROM public.games WHERE slug = 'football'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000066', (SELECT id FROM public.games WHERE slug = 'valorant'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000066', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000066', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000066', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000066', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.player_availability (profile_id, availability_type, expires_at)
VALUES ('00000000-0000-0000-0000-000000000066', 'instant', now() + interval '2 hours');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000066', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Nithin_FORTNITE', '579040817')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000066', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Nithin_MINECRAFT', '869284749')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000066', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Nithin_VALORANT', '524041706')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000067',
  NULL,
  'Karthik Kaimal',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000067', (SELECT id FROM public.games WHERE slug = 'football'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000067', (SELECT id FROM public.games WHERE slug = 'pool'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000067', (SELECT id FROM public.games WHERE slug = 'cricket'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000067', (SELECT id FROM public.games WHERE slug = 'table-tennis'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000067', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000067', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000067', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000067', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000067', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000068',
  NULL,
  'Mathew Iyer',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000068', (SELECT id FROM public.games WHERE slug = 'valorant'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000068', (SELECT id FROM public.games WHERE slug = 'cricket'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000068', (SELECT id FROM public.games WHERE slug = 'tennis'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000068', (SELECT id FROM public.games WHERE slug = 'football'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000068', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000068', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000068', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000068', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000068', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Mathew_VALORANT', '125521567')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000069',
  NULL,
  'Sandra Menon',
  'player',
  'below_18',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'School student interested in friendly weekend games and online multiplayer.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000069', (SELECT id FROM public.games WHERE slug = 'badminton'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000069', (SELECT id FROM public.games WHERE slug = 'football'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000069', (SELECT id FROM public.games WHERE slug = 'valorant'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000069', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000069', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000069', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000069', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000069', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Sandra_VALORANT', '142218587')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000070',
  NULL,
  'Kiran K',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000070', (SELECT id FROM public.games WHERE slug = 'badminton'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000070', (SELECT id FROM public.games WHERE slug = 'volleyball'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000070', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000070', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000070', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000070', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000070', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000071',
  NULL,
  'Vandana Thomas',
  'player',
  'below_18',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'School student interested in friendly weekend games and online multiplayer.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000071', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000071', (SELECT id FROM public.games WHERE slug = 'pubg'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000071', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000071', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000071', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000071', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000071', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000071', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Vandana_BGMI', '480815308')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000071', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Vandana_PUBG', '138887163')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000072',
  NULL,
  'Rohan George',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000072', (SELECT id FROM public.games WHERE slug = 'football'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000072', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000072', (SELECT id FROM public.games WHERE slug = 'table-tennis'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000072', (SELECT id FROM public.games WHERE slug = 'pubg'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000072', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000072', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000072', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000072', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.player_availability (profile_id, availability_type, expires_at)
VALUES ('00000000-0000-0000-0000-000000000072', 'instant', now() + interval '2 hours');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000072', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Rohan_FORTNITE', '146941596')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000072', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Rohan_PUBG', '702677083')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000073',
  NULL,
  'Akhil Nambiar',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000073', (SELECT id FROM public.games WHERE slug = 'volleyball'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000073', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000073', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000073', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000073', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000073', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000073', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000073', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Akhil_FORTNITE', '179080441')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000074',
  NULL,
  'Devika Warrier',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000074', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000074', (SELECT id FROM public.games WHERE slug = 'basketball'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000074', (SELECT id FROM public.games WHERE slug = 'cricket'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000074', (SELECT id FROM public.games WHERE slug = 'pool'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000074', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000074', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000074', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000074', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000074', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000074', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000074', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Devika_BGMI', '486089039')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000075',
  NULL,
  'Mathew Mathews',
  'player',
  'below_18',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'School student interested in friendly weekend games and online multiplayer.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000075', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000075', (SELECT id FROM public.games WHERE slug = 'football'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000075', (SELECT id FROM public.games WHERE slug = 'badminton'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000075', (SELECT id FROM public.games WHERE slug = 'pubg'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000075', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000075', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000075', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000075', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000075', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000075', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Mathew_FORTNITE', '893264855')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000075', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Mathew_PUBG', '960745358')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000076',
  NULL,
  'Sharon George',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000076', (SELECT id FROM public.games WHERE slug = 'football'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000076', (SELECT id FROM public.games WHERE slug = 'pool'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000076', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000076', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000076', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000076', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000076', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000076', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000076', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Sharon_MINECRAFT', '601229903')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000077',
  NULL,
  'Gokul P',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000077', (SELECT id FROM public.games WHERE slug = 'badminton'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000077', (SELECT id FROM public.games WHERE slug = 'cricket'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000077', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000077', (SELECT id FROM public.games WHERE slug = 'basketball'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000077', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000077', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000077', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000077', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000077', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Gokul_BGMI', '533394302')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000078',
  NULL,
  'Harikrishnan Joseph',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000078', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000078', (SELECT id FROM public.games WHERE slug = 'badminton'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000078', (SELECT id FROM public.games WHERE slug = 'carrom'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000078', (SELECT id FROM public.games WHERE slug = 'pubg'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000078', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000078', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000078', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000078', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.player_availability (profile_id, availability_type, expires_at)
VALUES ('00000000-0000-0000-0000-000000000078', 'instant', now() + interval '2 hours');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000078', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Harikrishnan_MINECRAFT', '268978221')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000078', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Harikrishnan_PUBG', '260821745')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000079',
  NULL,
  'Pranav Prabhu',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000079', (SELECT id FROM public.games WHERE slug = 'football'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000079', (SELECT id FROM public.games WHERE slug = 'volleyball'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000079', (SELECT id FROM public.games WHERE slug = 'basketball'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000079', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000079', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000079', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000079', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000079', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000079', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000079', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Pranav_MINECRAFT', '238265404')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000080',
  NULL,
  'Rohan Mohan',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'perunna'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000080', (SELECT id FROM public.games WHERE slug = 'basketball'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000080', (SELECT id FROM public.games WHERE slug = 'pubg'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000080', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000080', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000080', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000080', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000080', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000080', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Rohan_PUBG', '846496289')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000080', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'Rohan_FREE-FIRE', '850900637')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000081',
  NULL,
  'Naveen Menon',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000081', (SELECT id FROM public.games WHERE slug = 'table-tennis'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000081', (SELECT id FROM public.games WHERE slug = 'volleyball'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000081', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000081', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000081', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000081', 'scheduled', 4, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000081', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000081', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Naveen_MINECRAFT', '384734741')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000082',
  NULL,
  'Chithra Thomas',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000082', (SELECT id FROM public.games WHERE slug = 'pubg'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000082', (SELECT id FROM public.games WHERE slug = 'pool'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000082', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000082', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000082', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000082', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000082', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000082', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000082', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Chithra_PUBG', '368394371')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000082', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Chithra_BGMI', '459757150')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000083',
  NULL,
  'Gopika Iyer',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000083', (SELECT id FROM public.games WHERE slug = 'football'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000083', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000083', (SELECT id FROM public.games WHERE slug = 'cricket'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000083', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000083', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000083', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000083', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000083', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000083', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Gopika_MINECRAFT', '239065721')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000083', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'Gopika_FREE-FIRE', '122842925')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000084',
  NULL,
  'Akhil Philip',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000084', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000084', (SELECT id FROM public.games WHERE slug = 'badminton'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000084', (SELECT id FROM public.games WHERE slug = 'carrom'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000084', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000084', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000084', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000084', 'scheduled', 4, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000084', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.player_availability (profile_id, availability_type, expires_at)
VALUES ('00000000-0000-0000-0000-000000000084', 'instant', now() + interval '2 hours');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000084', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Akhil_MINECRAFT', '241282752')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000084', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Akhil_BGMI', '286320952')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000085',
  NULL,
  'Bhavana Panicker',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000085', (SELECT id FROM public.games WHERE slug = 'cricket'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000085', (SELECT id FROM public.games WHERE slug = 'chess'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000085', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000085', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000085', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000085', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000085', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000085', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000085', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Bhavana_BGMI', '451188521')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000086',
  NULL,
  'Siddharth Warrier',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000086', (SELECT id FROM public.games WHERE slug = 'tennis'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000086', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000086', (SELECT id FROM public.games WHERE slug = 'badminton'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000086', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000086', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000086', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000086', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000086', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000086', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Siddharth_MINECRAFT', '558354826')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000087',
  NULL,
  'Anjali Babu',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000087', (SELECT id FROM public.games WHERE slug = 'cricket'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000087', (SELECT id FROM public.games WHERE slug = 'table-tennis'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000087', (SELECT id FROM public.games WHERE slug = 'chess'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000087', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000087', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000087', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000087', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000088',
  NULL,
  'Thomas Das',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000088', (SELECT id FROM public.games WHERE slug = 'cricket'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000088', (SELECT id FROM public.games WHERE slug = 'chess'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000088', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000088', (SELECT id FROM public.games WHERE slug = 'pubg'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000088', (SELECT id FROM public.games WHERE slug = 'pool'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000088', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000088', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000088', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000088', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000088', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Thomas_MINECRAFT', '462766209')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000088', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Thomas_PUBG', '929856976')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000089',
  NULL,
  'Devika P',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000089', (SELECT id FROM public.games WHERE slug = 'football'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000089', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000089', (SELECT id FROM public.games WHERE slug = 'table-tennis'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000089', (SELECT id FROM public.games WHERE slug = 'carrom'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000089', (SELECT id FROM public.games WHERE slug = 'tennis'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000089', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000089', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000089', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000089', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000089', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Devika_BGMI', '390011420')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000090',
  NULL,
  'Kavya George',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000090', (SELECT id FROM public.games WHERE slug = 'carrom'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000090', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000090', (SELECT id FROM public.games WHERE slug = 'basketball'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000090', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000090', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000090', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000090', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.player_availability (profile_id, availability_type, expires_at)
VALUES ('00000000-0000-0000-0000-000000000090', 'instant', now() + interval '2 hours');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000090', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Kavya_MINECRAFT', '778253678')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000091',
  NULL,
  'Vaisakh Panicker',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000091', (SELECT id FROM public.games WHERE slug = 'chess'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000091', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000091', (SELECT id FROM public.games WHERE slug = 'pubg'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000091', (SELECT id FROM public.games WHERE slug = 'badminton'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000091', (SELECT id FROM public.games WHERE slug = 'cricket'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000091', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000091', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000091', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000091', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000091', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000091', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'Vaisakh_FREE-FIRE', '352936655')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000091', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Vaisakh_PUBG', '766438849')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000092',
  NULL,
  'Stephy R',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000092', (SELECT id FROM public.games WHERE slug = 'football'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000092', (SELECT id FROM public.games WHERE slug = 'badminton'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000092', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000092', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000092', (SELECT id FROM public.games WHERE slug = 'cricket'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000092', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000092', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000092', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000092', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000092', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000092', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000092', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Stephy_FORTNITE', '650020174')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000092', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Stephy_MINECRAFT', '886759857')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000093',
  NULL,
  'Devika Nambiar',
  'player',
  'below_18',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'School student interested in friendly weekend games and online multiplayer.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000093', (SELECT id FROM public.games WHERE slug = 'pubg'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000093', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000093', (SELECT id FROM public.games WHERE slug = 'badminton'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000093', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000093', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000093', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000093', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000093', 'scheduled', 4, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000093', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000093', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Devika_PUBG', '574545201')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000093', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Devika_BGMI', '725231574')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000094',
  NULL,
  'Kalyani P',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000094', (SELECT id FROM public.games WHERE slug = 'volleyball'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000094', (SELECT id FROM public.games WHERE slug = 'badminton'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000094', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000094', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000094', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000094', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000094', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000094', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Kalyani_MINECRAFT', '827655376')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000095',
  NULL,
  'Devika Mohan',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000095', (SELECT id FROM public.games WHERE slug = 'badminton'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000095', (SELECT id FROM public.games WHERE slug = 'valorant'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000095', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000095', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000095', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000095', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000095', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000095', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000095', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Devika_VALORANT', '552636173')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000096',
  NULL,
  'Meera George',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000096', (SELECT id FROM public.games WHERE slug = 'table-tennis'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000096', (SELECT id FROM public.games WHERE slug = 'cricket'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000096', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000096', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000096', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000096', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000096', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000096', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.player_availability (profile_id, availability_type, expires_at)
VALUES ('00000000-0000-0000-0000-000000000096', 'instant', now() + interval '2 hours');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000097',
  NULL,
  'Girish Panicker',
  'player',
  'below_18',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'School student interested in friendly weekend games and online multiplayer.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000097', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000097', (SELECT id FROM public.games WHERE slug = 'valorant'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000097', (SELECT id FROM public.games WHERE slug = 'football'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000097', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000097', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000097', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000097', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000097', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000097', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'Girish_FREE-FIRE', '691739112')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000097', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Girish_VALORANT', '594437666')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000098',
  NULL,
  'Sebin Panicker',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000098', (SELECT id FROM public.games WHERE slug = 'volleyball'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000098', (SELECT id FROM public.games WHERE slug = 'chess'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000098', (SELECT id FROM public.games WHERE slug = 'basketball'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000098', (SELECT id FROM public.games WHERE slug = 'tennis'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000098', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000098', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000098', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000098', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000099',
  NULL,
  'Swathi Mohan',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000099', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000099', (SELECT id FROM public.games WHERE slug = 'football'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000099', (SELECT id FROM public.games WHERE slug = 'table-tennis'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000099', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000099', (SELECT id FROM public.games WHERE slug = 'chess'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000099', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000099', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000099', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000099', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000099', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000099', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Swathi_FORTNITE', '345806523')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000099', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'Swathi_FREE-FIRE', '336283187')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000100',
  NULL,
  'Parvathy Menon',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000100', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000100', (SELECT id FROM public.games WHERE slug = 'volleyball'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000100', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000100', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000100', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000100', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000100', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000100', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'Parvathy_FREE-FIRE', '641358933')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000101',
  NULL,
  'Gayathri R',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000101', (SELECT id FROM public.games WHERE slug = 'table-tennis'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000101', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000101', (SELECT id FROM public.games WHERE slug = 'volleyball'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000101', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000101', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000101', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000101', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000101', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Gayathri_MINECRAFT', '487680810')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000102',
  NULL,
  'Lakshmi Thomas',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000102', (SELECT id FROM public.games WHERE slug = 'football'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000102', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000102', (SELECT id FROM public.games WHERE slug = 'badminton'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000102', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000102', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000102', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000102', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.player_availability (profile_id, availability_type, expires_at)
VALUES ('00000000-0000-0000-0000-000000000102', 'instant', now() + interval '2 hours');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000102', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Lakshmi_FORTNITE', '680835587')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000103',
  NULL,
  'Achuthan Warrier',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000103', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000103', (SELECT id FROM public.games WHERE slug = 'football'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000103', (SELECT id FROM public.games WHERE slug = 'valorant'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000103', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000103', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000103', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000103', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000103', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000103', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Achuthan_FORTNITE', '338327718')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000103', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Achuthan_VALORANT', '994926573')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000104',
  NULL,
  'Adarsh Kumar',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000104', (SELECT id FROM public.games WHERE slug = 'chess'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000104', (SELECT id FROM public.games WHERE slug = 'basketball'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000104', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000104', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000104', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000104', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000104', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000105',
  NULL,
  'Nayana Chandran',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000105', (SELECT id FROM public.games WHERE slug = 'carrom'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000105', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000105', (SELECT id FROM public.games WHERE slug = 'pubg'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000105', (SELECT id FROM public.games WHERE slug = 'badminton'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000105', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000105', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000105', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000105', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000105', 'scheduled', 4, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000105', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000105', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Nayana_MINECRAFT', '219263138')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000105', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Nayana_PUBG', '772778180')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000106',
  NULL,
  'George Menon',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000106', (SELECT id FROM public.games WHERE slug = 'chess'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000106', (SELECT id FROM public.games WHERE slug = 'football'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000106', (SELECT id FROM public.games WHERE slug = 'tennis'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000106', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000106', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000106', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000106', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000107',
  NULL,
  'Sharon Panicker',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000107', (SELECT id FROM public.games WHERE slug = 'football'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000107', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000107', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000107', (SELECT id FROM public.games WHERE slug = 'cricket'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000107', (SELECT id FROM public.games WHERE slug = 'basketball'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000107', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000107', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000107', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000107', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000107', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'Sharon_FREE-FIRE', '284075163')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000107', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Sharon_MINECRAFT', '707611267')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000108',
  NULL,
  'Sharada Nath',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000108', (SELECT id FROM public.games WHERE slug = 'pubg'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000108', (SELECT id FROM public.games WHERE slug = 'badminton'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000108', (SELECT id FROM public.games WHERE slug = 'tennis'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000108', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000108', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000108', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000108', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.player_availability (profile_id, availability_type, expires_at)
VALUES ('00000000-0000-0000-0000-000000000108', 'instant', now() + interval '2 hours');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000108', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Sharada_PUBG', '775808473')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000109',
  NULL,
  'Pooja George',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000109', (SELECT id FROM public.games WHERE slug = 'pubg'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000109', (SELECT id FROM public.games WHERE slug = 'basketball'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000109', (SELECT id FROM public.games WHERE slug = 'chess'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000109', (SELECT id FROM public.games WHERE slug = 'pool'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000109', (SELECT id FROM public.games WHERE slug = 'football'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000109', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000109', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000109', 'scheduled', 4, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000109', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000109', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Pooja_PUBG', '766903863')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000110',
  NULL,
  'Ramanathan Iyer',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000110', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000110', (SELECT id FROM public.games WHERE slug = 'tennis'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000110', (SELECT id FROM public.games WHERE slug = 'valorant'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000110', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000110', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000110', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000110', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000110', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000110', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Ramanathan_MINECRAFT', '361785305')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000110', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Ramanathan_VALORANT', '112497433')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000111',
  NULL,
  'Pooja Mathews',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000111', (SELECT id FROM public.games WHERE slug = 'chess'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000111', (SELECT id FROM public.games WHERE slug = 'table-tennis'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000111', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000111', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000111', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000111', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000111', 'scheduled', 4, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000111', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000111', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Pooja_FORTNITE', '379707757')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000112',
  NULL,
  'Keerthana Thomas',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000112', (SELECT id FROM public.games WHERE slug = 'volleyball'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000112', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000112', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000112', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000112', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000112', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000112', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000112', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Keerthana_MINECRAFT', '253793014')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000112', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'Keerthana_FREE-FIRE', '529217790')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000113',
  NULL,
  'Nayana S',
  'player',
  'below_18',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'School student interested in friendly weekend games and online multiplayer.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000113', (SELECT id FROM public.games WHERE slug = 'football'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000113', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000113', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000113', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000113', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000113', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000113', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000113', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'Nayana_FREE-FIRE', '708490338')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000113', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Nayana_FORTNITE', '408150437')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000114',
  NULL,
  'Ananya R',
  'player',
  'below_18',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'School student interested in friendly weekend games and online multiplayer.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000114', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000114', (SELECT id FROM public.games WHERE slug = 'valorant'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000114', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000114', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000114', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000114', 'scheduled', 4, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000114', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.player_availability (profile_id, availability_type, expires_at)
VALUES ('00000000-0000-0000-0000-000000000114', 'instant', now() + interval '2 hours');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000114', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'Ananya_FREE-FIRE', '377837266')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000114', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Ananya_VALORANT', '534554435')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000115',
  NULL,
  'Gayathri Prabhu',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'vazhappally'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000115', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000115', (SELECT id FROM public.games WHERE slug = 'pool'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000115', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000115', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000115', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000115', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000115', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'Gayathri_FREE-FIRE', '884710448')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000116',
  NULL,
  'Aparna Iyer',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000116', (SELECT id FROM public.games WHERE slug = 'badminton'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000116', (SELECT id FROM public.games WHERE slug = 'table-tennis'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000116', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000116', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000116', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000116', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000116', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000117',
  NULL,
  'Anu S',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000117', (SELECT id FROM public.games WHERE slug = 'chess'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000117', (SELECT id FROM public.games WHERE slug = 'football'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000117', (SELECT id FROM public.games WHERE slug = 'cricket'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000117', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000117', (SELECT id FROM public.games WHERE slug = 'pool'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000117', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000117', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000117', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000117', 'scheduled', 4, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000117', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000117', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Anu_MINECRAFT', '437537951')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000118',
  NULL,
  'Devaki Chandran',
  'player',
  'below_18',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'School student interested in friendly weekend games and online multiplayer.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000118', (SELECT id FROM public.games WHERE slug = 'pubg'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000118', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000118', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000118', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000118', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000118', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000118', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000118', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000118', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Devaki_PUBG', '224988704')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000118', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Devaki_FORTNITE', '860852211')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000118', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Devaki_MINECRAFT', '747094540')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000118', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Devaki_BGMI', '895130939')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000119',
  NULL,
  'Krishnan Shenoy',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000119', (SELECT id FROM public.games WHERE slug = 'volleyball'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000119', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000119', (SELECT id FROM public.games WHERE slug = 'basketball'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000119', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000119', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000119', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000119', 'scheduled', 4, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000119', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000119', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Krishnan_BGMI', '621101824')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000120',
  NULL,
  'Aparna Das',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000120', (SELECT id FROM public.games WHERE slug = 'football'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000120', (SELECT id FROM public.games WHERE slug = 'chess'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000120', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000120', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000120', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000120', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000120', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.player_availability (profile_id, availability_type, expires_at)
VALUES ('00000000-0000-0000-0000-000000000120', 'instant', now() + interval '2 hours');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000120', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Aparna_MINECRAFT', '366748002')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000121',
  NULL,
  'Madhavan S',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000121', (SELECT id FROM public.games WHERE slug = 'badminton'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000121', (SELECT id FROM public.games WHERE slug = 'basketball'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000121', (SELECT id FROM public.games WHERE slug = 'cricket'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000121', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000121', (SELECT id FROM public.games WHERE slug = 'football'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000121', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000121', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000121', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000121', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000121', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000121', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Madhavan_BGMI', '777017829')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000122',
  NULL,
  'Balakrishnan Nambiar',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000122', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000122', (SELECT id FROM public.games WHERE slug = 'table-tennis'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000122', (SELECT id FROM public.games WHERE slug = 'carrom'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000122', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000122', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000122', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000122', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000122', 'scheduled', 1, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000122', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000122', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'Balakrishnan_FREE-FIRE', '108718119')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000123',
  NULL,
  'Harikrishnan Thomas',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000123', (SELECT id FROM public.games WHERE slug = 'pool'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000123', (SELECT id FROM public.games WHERE slug = 'football'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000123', (SELECT id FROM public.games WHERE slug = 'cricket'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000123', (SELECT id FROM public.games WHERE slug = 'tennis'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000123', (SELECT id FROM public.games WHERE slug = 'chess'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000123', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000123', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000123', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000123', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000123', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000124',
  NULL,
  'Bhadra Babu',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000124', (SELECT id FROM public.games WHERE slug = 'valorant'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000124', (SELECT id FROM public.games WHERE slug = 'chess'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000124', (SELECT id FROM public.games WHERE slug = 'football'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000124', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000124', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000124', 'scheduled', 4, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000124', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000124', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Bhadra_VALORANT', '682203353')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000125',
  NULL,
  'Sreerag Panicker',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000125', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000125', (SELECT id FROM public.games WHERE slug = 'valorant'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000125', (SELECT id FROM public.games WHERE slug = 'football'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000125', (SELECT id FROM public.games WHERE slug = 'cricket'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000125', (SELECT id FROM public.games WHERE slug = 'table-tennis'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000125', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000125', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000125', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000125', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000125', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000125', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Sreerag_FORTNITE', '292681240')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000125', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Sreerag_VALORANT', '132569859')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000126',
  NULL,
  'Chithra Varghese',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000126', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000126', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000126', (SELECT id FROM public.games WHERE slug = 'table-tennis'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000126', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000126', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000126', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000126', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000126', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.player_availability (profile_id, availability_type, expires_at)
VALUES ('00000000-0000-0000-0000-000000000126', 'instant', now() + interval '2 hours');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000126', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Chithra_MINECRAFT', '835370926')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000126', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Chithra_BGMI', '489765498')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000127',
  NULL,
  'Manoj Varghese',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000127', (SELECT id FROM public.games WHERE slug = 'volleyball'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000127', (SELECT id FROM public.games WHERE slug = 'table-tennis'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000127', (SELECT id FROM public.games WHERE slug = 'basketball'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000127', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000127', (SELECT id FROM public.games WHERE slug = 'pool'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000127', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000127', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000127', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000127', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000127', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Manoj_FORTNITE', '434845249')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000128',
  NULL,
  'Sreedevi Das',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000128', (SELECT id FROM public.games WHERE slug = 'valorant'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000128', (SELECT id FROM public.games WHERE slug = 'football'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000128', (SELECT id FROM public.games WHERE slug = 'cricket'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000128', (SELECT id FROM public.games WHERE slug = 'carrom'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000128', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000128', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000128', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000128', 'scheduled', 4, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000128', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000128', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Sreedevi_VALORANT', '158877820')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000128', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Sreedevi_MINECRAFT', '856975117')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000129',
  NULL,
  'Sreenath Chacko',
  'player',
  'below_18',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'School student interested in friendly weekend games and online multiplayer.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000129', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000129', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000129', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000129', (SELECT id FROM public.games WHERE slug = 'valorant'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000129', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000129', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000129', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000129', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000129', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000129', (SELECT id FROM public.games WHERE slug = 'fortnite'), 'Sreenath_FORTNITE', '795796603')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000129', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Sreenath_MINECRAFT', '299955587')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000129', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'Sreenath_FREE-FIRE', '876209845')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000129', (SELECT id FROM public.games WHERE slug = 'valorant'), 'Sreenath_VALORANT', '314452035')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000130',
  NULL,
  'Nandhu George',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000130', (SELECT id FROM public.games WHERE slug = 'football'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000130', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000130', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000130', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000130', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000130', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000130', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Nandhu_BGMI', '330220755')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000131',
  NULL,
  'Anu Joseph',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000131', (SELECT id FROM public.games WHERE slug = 'carrom'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000131', (SELECT id FROM public.games WHERE slug = 'cricket'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000131', (SELECT id FROM public.games WHERE slug = 'pubg'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000131', (SELECT id FROM public.games WHERE slug = 'tennis'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000131', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000131', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000131', 'scheduled', 4, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000131', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000131', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Anu_PUBG', '445115110')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000132',
  NULL,
  'Rahul Mathews',
  'player',
  'below_18',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'School student interested in friendly weekend games and online multiplayer.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000132', (SELECT id FROM public.games WHERE slug = 'pubg'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000132', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000132', (SELECT id FROM public.games WHERE slug = 'badminton'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000132', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000132', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000132', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000132', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000132', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.player_availability (profile_id, availability_type, expires_at)
VALUES ('00000000-0000-0000-0000-000000000132', 'instant', now() + interval '2 hours');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000132', (SELECT id FROM public.games WHERE slug = 'pubg'), 'Rahul_PUBG', '316764254')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000132', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Rahul_BGMI', '707599482')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000133',
  NULL,
  'Rahul Menon',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000133', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000133', (SELECT id FROM public.games WHERE slug = 'badminton'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000133', (SELECT id FROM public.games WHERE slug = 'carrom'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000133', (SELECT id FROM public.games WHERE slug = 'table-tennis'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000133', (SELECT id FROM public.games WHERE slug = 'chess'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000133', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000133', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000133', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000133', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000133', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000133', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Rahul_BGMI', '788531426')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000134',
  NULL,
  'Arya P',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000134', (SELECT id FROM public.games WHERE slug = 'chess'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000134', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000134', (SELECT id FROM public.games WHERE slug = 'pool'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000134', (SELECT id FROM public.games WHERE slug = 'carrom'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000134', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000134', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000134', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000134', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000134', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000134', (SELECT id FROM public.games WHERE slug = 'free-fire'), 'Arya_FREE-FIRE', '605428660')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000135',
  NULL,
  'Shilpa Chacko',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Enthusiastic sports & gaming player based in Changanassery.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000135', (SELECT id FROM public.games WHERE slug = 'tennis'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000135', (SELECT id FROM public.games WHERE slug = 'cricket'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000135', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000135', (SELECT id FROM public.games WHERE slug = 'badminton'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000135', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000135', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000135', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000135', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000135', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000135', (SELECT id FROM public.games WHERE slug = 'bgmi'), 'Shilpa_BGMI', '471358906')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('00000000-0000-0000-0000-000000000135', (SELECT id FROM public.games WHERE slug = 'minecraft'), 'Shilpa_MINECRAFT', '222625260')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000136',
  NULL,
  'Abhishek Chandran',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Senior recreational player; enjoys evening chess and casual carrom matches.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000136', (SELECT id FROM public.games WHERE slug = 'chess'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000136', (SELECT id FROM public.games WHERE slug = 'carrom'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000136', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000136', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000136', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000136', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000136', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000137',
  NULL,
  'Roshan Kaimal',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Senior recreational player; enjoys evening chess and casual carrom matches.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000137', (SELECT id FROM public.games WHERE slug = 'chess'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000137', (SELECT id FROM public.games WHERE slug = 'carrom'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000137', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000137', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000137', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000137', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000138',
  NULL,
  'Achuthan K',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Senior recreational player; enjoys evening chess and casual carrom matches.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000138', (SELECT id FROM public.games WHERE slug = 'chess'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000138', (SELECT id FROM public.games WHERE slug = 'carrom'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000138', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000138', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000138', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000138', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000138', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.player_availability (profile_id, availability_type, expires_at)
VALUES ('00000000-0000-0000-0000-000000000138', 'instant', now() + interval '2 hours');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000139',
  NULL,
  'Surya Warrier',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Senior recreational player; enjoys evening chess and casual carrom matches.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000139', (SELECT id FROM public.games WHERE slug = 'chess'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000139', (SELECT id FROM public.games WHERE slug = 'carrom'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000139', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000139', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000139', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000139', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000140',
  NULL,
  'Joel Chacko',
  'player',
  'below_18',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'School student interested in friendly weekend games and online multiplayer.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000140', (SELECT id FROM public.games WHERE slug = 'chess'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000140', (SELECT id FROM public.games WHERE slug = 'carrom'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000140', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000140', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000140', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000140', 'scheduled', 4, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000140', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000141',
  NULL,
  'Vishnu Varma',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Senior recreational player; enjoys evening chess and casual carrom matches.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000141', (SELECT id FROM public.games WHERE slug = 'chess'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000141', (SELECT id FROM public.games WHERE slug = 'carrom'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000141', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000141', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000141', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000141', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000141', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000141', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000142',
  NULL,
  'Mathew Nair',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Senior recreational player; enjoys evening chess and casual carrom matches.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000142', (SELECT id FROM public.games WHERE slug = 'chess'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000142', (SELECT id FROM public.games WHERE slug = 'carrom'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000142', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000142', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000142', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000142', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000142', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000143',
  NULL,
  'Sruthi Kumar',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Senior recreational player; enjoys evening chess and casual carrom matches.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000143', (SELECT id FROM public.games WHERE slug = 'chess'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000143', (SELECT id FROM public.games WHERE slug = 'carrom'), 'beginner', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000143', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000143', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000143', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000143', 'scheduled', 4, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000143', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000144',
  NULL,
  'Jithin Kurian',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Senior recreational player; enjoys evening chess and casual carrom matches.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000144', (SELECT id FROM public.games WHERE slug = 'chess'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000144', (SELECT id FROM public.games WHERE slug = 'carrom'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000144', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000144', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000144', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000144', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.player_availability (profile_id, availability_type, expires_at)
VALUES ('00000000-0000-0000-0000-000000000144', 'instant', now() + interval '2 hours');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000145',
  NULL,
  'Padmini Panicker',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Senior recreational player; enjoys evening chess and casual carrom matches.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000145', (SELECT id FROM public.games WHERE slug = 'chess'), 'advanced', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000145', (SELECT id FROM public.games WHERE slug = 'carrom'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000145', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000145', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000145', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000145', 'scheduled', 5, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000145', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000146',
  NULL,
  'Nithin Nambiar',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Senior recreational player; enjoys evening chess and casual carrom matches.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000146', (SELECT id FROM public.games WHERE slug = 'chess'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000146', (SELECT id FROM public.games WHERE slug = 'carrom'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000146', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000146', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000146', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000146', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000146', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000147',
  NULL,
  'Vasantha Philip',
  'player',
  'below_18',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'School student interested in friendly weekend games and online multiplayer.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000147', (SELECT id FROM public.games WHERE slug = 'chess'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000147', (SELECT id FROM public.games WHERE slug = 'carrom'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000147', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000147', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000147', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000147', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000148',
  NULL,
  'Girish Nair',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Senior recreational player; enjoys evening chess and casual carrom matches.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000148', (SELECT id FROM public.games WHERE slug = 'chess'), 'intermediate', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000148', (SELECT id FROM public.games WHERE slug = 'carrom'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000148', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000148', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000148', (SELECT id FROM public.languages WHERE code = 'hi'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000148', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000148', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000149',
  NULL,
  'Chithra Philip',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Senior recreational player; enjoys evening chess and casual carrom matches.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000149', (SELECT id FROM public.games WHERE slug = 'chess'), 'advanced', 'casual')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000149', (SELECT id FROM public.games WHERE slug = 'carrom'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000149', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000149', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000149', 'scheduled', 3, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000149', 'scheduled', 6, '16:00', '19:00');

INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000150',
  NULL,
  'Bipin Chandran',
  'player',
  '18_and_above',
  (SELECT id FROM public.areas WHERE slug = 'kurisummoodu'),
  'Senior recreational player; enjoys evening chess and casual carrom matches.',
  true,
  'active',
  true,
  false
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000150', (SELECT id FROM public.games WHERE slug = 'chess'), 'beginner', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('00000000-0000-0000-0000-000000000150', (SELECT id FROM public.games WHERE slug = 'carrom'), 'intermediate', 'competitive')
ON CONFLICT (profile_id, game_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000150', (SELECT id FROM public.languages WHERE code = 'ml'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000150', (SELECT id FROM public.languages WHERE code = 'en'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('00000000-0000-0000-0000-000000000150', (SELECT id FROM public.languages WHERE code = 'ta'))
ON CONFLICT (profile_id, language_id) DO NOTHING;

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000150', 'scheduled', 2, '16:00', '18:30');

INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('00000000-0000-0000-0000-000000000150', 'scheduled', 0, '16:00', '19:00');

INSERT INTO public.player_availability (profile_id, availability_type, expires_at)
VALUES ('00000000-0000-0000-0000-000000000150', 'instant', now() + interval '2 hours');

INSERT INTO public.communities (id, name, description, game_id, creator_id)
VALUES (
  '22222222-2222-2222-2222-222222220001',
  'Malayalam PUBG Squad',
  'Daily night PUBG matches for Malayalam-speaking gamers.',
  (SELECT id FROM public.games WHERE slug = 'pubg'),
  '00000000-0000-0000-0000-000000000001'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220001', '00000000-0000-0000-0000-000000000001', 'creator')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220001', '00000000-0000-0000-0000-000000000005', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220001', '00000000-0000-0000-0000-000000000007', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220001', '00000000-0000-0000-0000-000000000008', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220001', '00000000-0000-0000-0000-000000000019', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220001', '00000000-0000-0000-0000-000000000023', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220001', '00000000-0000-0000-0000-000000000027', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220001', '00000000-0000-0000-0000-000000000035', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220001', '00000000-0000-0000-0000-000000000038', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220001', '00000000-0000-0000-0000-000000000047', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220001', '00000000-0000-0000-0000-000000000055', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.communities (id, name, description, game_id, creator_id)
VALUES (
  '22222222-2222-2222-2222-222222220002',
  'Changanassery Football Enthusiasts',
  'Weekend turf 7s and ground football sessions in Town & Perunna.',
  (SELECT id FROM public.games WHERE slug = 'football'),
  '00000000-0000-0000-0000-000000000001'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220002', '00000000-0000-0000-0000-000000000001', 'creator')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220002', '00000000-0000-0000-0000-000000000008', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220002', '00000000-0000-0000-0000-000000000009', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220002', '00000000-0000-0000-0000-000000000011', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220002', '00000000-0000-0000-0000-000000000012', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220002', '00000000-0000-0000-0000-000000000013', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220002', '00000000-0000-0000-0000-000000000018', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220002', '00000000-0000-0000-0000-000000000021', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220002', '00000000-0000-0000-0000-000000000023', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220002', '00000000-0000-0000-0000-000000000025', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220002', '00000000-0000-0000-0000-000000000029', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.communities (id, name, description, game_id, creator_id)
VALUES (
  '22222222-2222-2222-2222-222222220003',
  'Evening Chess Club',
  'Over-the-board casual & timed chess at the Municipal Park & Community Centres.',
  (SELECT id FROM public.games WHERE slug = 'chess'),
  '00000000-0000-0000-0000-000000000004'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220003', '00000000-0000-0000-0000-000000000004', 'creator')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220003', '00000000-0000-0000-0000-000000000002', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220003', '00000000-0000-0000-0000-000000000003', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220003', '00000000-0000-0000-0000-000000000005', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220003', '00000000-0000-0000-0000-000000000006', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220003', '00000000-0000-0000-0000-000000000013', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220003', '00000000-0000-0000-0000-000000000015', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220003', '00000000-0000-0000-0000-000000000026', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220003', '00000000-0000-0000-0000-000000000028', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220003', '00000000-0000-0000-0000-000000000033', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220003', '00000000-0000-0000-0000-000000000038', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.communities (id, name, description, game_id, creator_id)
VALUES (
  '22222222-2222-2222-2222-222222220004',
  'Kurisummoodu Badminton Arena Club',
  'Regular weekday evening doubles and singles badminton.',
  (SELECT id FROM public.games WHERE slug = 'badminton'),
  '00000000-0000-0000-0000-000000000002'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220004', '00000000-0000-0000-0000-000000000002', 'creator')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220004', '00000000-0000-0000-0000-000000000004', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220004', '00000000-0000-0000-0000-000000000010', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220004', '00000000-0000-0000-0000-000000000014', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220004', '00000000-0000-0000-0000-000000000019', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220004', '00000000-0000-0000-0000-000000000021', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220004', '00000000-0000-0000-0000-000000000022', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220004', '00000000-0000-0000-0000-000000000024', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220004', '00000000-0000-0000-0000-000000000027', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220004', '00000000-0000-0000-0000-000000000030', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220004', '00000000-0000-0000-0000-000000000035', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.communities (id, name, description, game_id, creator_id)
VALUES (
  '22222222-2222-2222-2222-222222220005',
  'Weekend Cricket Warriors',
  'Sunday morning cricket matches at Perunna Sports Complex ground.',
  (SELECT id FROM public.games WHERE slug = 'cricket'),
  '00000000-0000-0000-0000-000000000003'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220005', '00000000-0000-0000-0000-000000000003', 'creator')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220005', '00000000-0000-0000-0000-000000000005', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220005', '00000000-0000-0000-0000-000000000007', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220005', '00000000-0000-0000-0000-000000000011', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220005', '00000000-0000-0000-0000-000000000012', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220005', '00000000-0000-0000-0000-000000000015', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220005', '00000000-0000-0000-0000-000000000018', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220005', '00000000-0000-0000-0000-000000000020', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220005', '00000000-0000-0000-0000-000000000025', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220005', '00000000-0000-0000-0000-000000000029', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220005', '00000000-0000-0000-0000-000000000034', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.communities (id, name, description, game_id, creator_id)
VALUES (
  '22222222-2222-2222-2222-222222220006',
  'Free Fire Strike Team',
  'Clash Squad and battle royale coordination for local gamers.',
  (SELECT id FROM public.games WHERE slug = 'free-fire'),
  '00000000-0000-0000-0000-000000000005'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220006', '00000000-0000-0000-0000-000000000005', 'creator')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220006', '00000000-0000-0000-0000-000000000008', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220006', '00000000-0000-0000-0000-000000000010', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220006', '00000000-0000-0000-0000-000000000022', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220006', '00000000-0000-0000-0000-000000000024', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220006', '00000000-0000-0000-0000-000000000029', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220006', '00000000-0000-0000-0000-000000000031', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220006', '00000000-0000-0000-0000-000000000043', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220006', '00000000-0000-0000-0000-000000000044', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220006', '00000000-0000-0000-0000-000000000059', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220006', '00000000-0000-0000-0000-000000000063', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.communities (id, name, description, game_id, creator_id)
VALUES (
  '22222222-2222-2222-2222-222222220007',
  'Perunna Table Tennis Club',
  'Fast-paced table tennis rallies at Perunna Community Centre.',
  (SELECT id FROM public.games WHERE slug = 'table-tennis'),
  '00000000-0000-0000-0000-000000000004'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220007', '00000000-0000-0000-0000-000000000004', 'creator')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220007', '00000000-0000-0000-0000-000000000011', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220007', '00000000-0000-0000-0000-000000000017', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220007', '00000000-0000-0000-0000-000000000021', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220007', '00000000-0000-0000-0000-000000000022', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220007', '00000000-0000-0000-0000-000000000029', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220007', '00000000-0000-0000-0000-000000000032', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220007', '00000000-0000-0000-0000-000000000040', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220007', '00000000-0000-0000-0000-000000000046', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220007', '00000000-0000-0000-0000-000000000061', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220007', '00000000-0000-0000-0000-000000000067', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.communities (id, name, description, game_id, creator_id)
VALUES (
  '22222222-2222-2222-2222-222222220008',
  'Carrom Masters Changanassery',
  'Recreational doubles carrom board gatherings.',
  (SELECT id FROM public.games WHERE slug = 'carrom'),
  '00000000-0000-0000-0000-000000000006'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220008', '00000000-0000-0000-0000-000000000006', 'creator')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220008', '00000000-0000-0000-0000-000000000002', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220008', '00000000-0000-0000-0000-000000000007', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220008', '00000000-0000-0000-0000-000000000013', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220008', '00000000-0000-0000-0000-000000000014', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220008', '00000000-0000-0000-0000-000000000020', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220008', '00000000-0000-0000-0000-000000000022', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220008', '00000000-0000-0000-0000-000000000054', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220008', '00000000-0000-0000-0000-000000000056', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220008', '00000000-0000-0000-0000-000000000057', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220008', '00000000-0000-0000-0000-000000000060', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.communities (id, name, description, game_id, creator_id)
VALUES (
  '22222222-2222-2222-2222-222222220009',
  'Valorant Kerala Gamers',
  'Competitive 5v5 unrated and competitive Valorant lobbies.',
  (SELECT id FROM public.games WHERE slug = 'valorant'),
  '00000000-0000-0000-0000-000000000003'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220009', '00000000-0000-0000-0000-000000000003', 'creator')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220009', '00000000-0000-0000-0000-000000000002', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220009', '00000000-0000-0000-0000-000000000004', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220009', '00000000-0000-0000-0000-000000000005', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220009', '00000000-0000-0000-0000-000000000009', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220009', '00000000-0000-0000-0000-000000000010', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220009', '00000000-0000-0000-0000-000000000011', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220009', '00000000-0000-0000-0000-000000000021', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220009', '00000000-0000-0000-0000-000000000024', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220009', '00000000-0000-0000-0000-000000000036', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220009', '00000000-0000-0000-0000-000000000045', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.communities (id, name, description, game_id, creator_id)
VALUES (
  '22222222-2222-2222-2222-222222220010',
  'Vazhappally Volleyball Circle',
  'Evening volleyball sessions at Vazhappally Community Sports Court.',
  (SELECT id FROM public.games WHERE slug = 'volleyball'),
  '00000000-0000-0000-0000-000000000007'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220010', '00000000-0000-0000-0000-000000000007', 'creator')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220010', '00000000-0000-0000-0000-000000000001', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220010', '00000000-0000-0000-0000-000000000014', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220010', '00000000-0000-0000-0000-000000000015', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220010', '00000000-0000-0000-0000-000000000024', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220010', '00000000-0000-0000-0000-000000000026', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220010', '00000000-0000-0000-0000-000000000028', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220010', '00000000-0000-0000-0000-000000000030', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220010', '00000000-0000-0000-0000-000000000031', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220010', '00000000-0000-0000-0000-000000000036', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('22222222-2222-2222-2222-222222220010', '00000000-0000-0000-0000-000000000039', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;

INSERT INTO public.matches (id, organizer_id, game_id, meeting_place_id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, preferred_language_id)
VALUES (
  '33333333-3333-3333-3333-333333330001',
  '00000000-0000-0000-0000-000000000001',
  (SELECT id FROM public.games WHERE slug = 'football'),
  (SELECT id FROM public.meeting_places WHERE name = 'Changanassery Municipal Turf'),
  CURRENT_DATE + 1,
  '17:30',
  60,
  10,
  5,
  'open',
  'recruiting',
  (SELECT id FROM public.languages WHERE code = 'ml')
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330001', '00000000-0000-0000-0000-000000000001', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.matches (id, organizer_id, game_id, meeting_place_id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, preferred_language_id)
VALUES (
  '33333333-3333-3333-3333-333333330002',
  '00000000-0000-0000-0000-000000000005',
  (SELECT id FROM public.games WHERE slug = 'football'),
  (SELECT id FROM public.meeting_places WHERE name = 'Perunna Sports Complex Ground'),
  CURRENT_DATE + 2,
  '16:30',
  60,
  12,
  6,
  'approval',
  'recruiting',
  (SELECT id FROM public.languages WHERE code = 'ml')
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330002', '00000000-0000-0000-0000-000000000005', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.matches (id, organizer_id, game_id, meeting_place_id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, preferred_language_id)
VALUES (
  '33333333-3333-3333-3333-333333330003',
  '00000000-0000-0000-0000-000000000008',
  (SELECT id FROM public.games WHERE slug = 'football'),
  (SELECT id FROM public.meeting_places WHERE name = 'Changanassery Municipal Turf'),
  CURRENT_DATE + 1,
  '19:00',
  60,
  10,
  4,
  'open',
  'full',
  (SELECT id FROM public.languages WHERE code = 'ml')
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330003', '00000000-0000-0000-0000-000000000008', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330003', '00000000-0000-0000-0000-000000000001', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330003', '00000000-0000-0000-0000-000000000009', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330003', '00000000-0000-0000-0000-000000000011', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330003', '00000000-0000-0000-0000-000000000012', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330003', '00000000-0000-0000-0000-000000000013', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.matches (id, organizer_id, game_id, meeting_place_id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, preferred_language_id)
VALUES (
  '33333333-3333-3333-3333-333333330004',
  '00000000-0000-0000-0000-000000000009',
  (SELECT id FROM public.games WHERE slug = 'football'),
  (SELECT id FROM public.meeting_places WHERE name = 'Perunna Sports Complex Ground'),
  CURRENT_DATE + 3,
  '16:00',
  60,
  14,
  7,
  'open',
  'recruiting',
  (SELECT id FROM public.languages WHERE code = 'ml')
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330004', '00000000-0000-0000-0000-000000000009', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.matches (id, organizer_id, game_id, meeting_place_id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, preferred_language_id)
VALUES (
  '33333333-3333-3333-3333-333333330005',
  '00000000-0000-0000-0000-000000000001',
  (SELECT id FROM public.games WHERE slug = 'football'),
  (SELECT id FROM public.meeting_places WHERE name = 'Changanassery Municipal Turf'),
  CURRENT_DATE - 2,
  '17:00',
  60,
  10,
  9,
  'open',
  'completed',
  (SELECT id FROM public.languages WHERE code = 'ml')
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330005', '00000000-0000-0000-0000-000000000001', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.matches (id, organizer_id, game_id, meeting_place_id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, preferred_language_id)
VALUES (
  '33333333-3333-3333-3333-333333330006',
  '00000000-0000-0000-0000-000000000003',
  (SELECT id FROM public.games WHERE slug = 'cricket'),
  (SELECT id FROM public.meeting_places WHERE name = 'Perunna Sports Complex Ground'),
  CURRENT_DATE + 4,
  '07:30',
  60,
  14,
  8,
  'open',
  'recruiting',
  (SELECT id FROM public.languages WHERE code = 'ml')
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330006', '00000000-0000-0000-0000-000000000003', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.matches (id, organizer_id, game_id, meeting_place_id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, preferred_language_id)
VALUES (
  '33333333-3333-3333-3333-333333330007',
  '00000000-0000-0000-0000-000000000010',
  (SELECT id FROM public.games WHERE slug = 'cricket'),
  (SELECT id FROM public.meeting_places WHERE name = 'Changanassery Municipal Turf'),
  CURRENT_DATE + 2,
  '20:00',
  60,
  12,
  6,
  'approval',
  'recruiting',
  (SELECT id FROM public.languages WHERE code = 'ml')
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330007', '00000000-0000-0000-0000-000000000010', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.matches (id, organizer_id, game_id, meeting_place_id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, preferred_language_id)
VALUES (
  '33333333-3333-3333-3333-333333330008',
  '00000000-0000-0000-0000-000000000003',
  (SELECT id FROM public.games WHERE slug = 'cricket'),
  (SELECT id FROM public.meeting_places WHERE name = 'Perunna Sports Complex Ground'),
  CURRENT_DATE - 3,
  '08:00',
  60,
  14,
  12,
  'open',
  'completed',
  (SELECT id FROM public.languages WHERE code = 'ml')
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330008', '00000000-0000-0000-0000-000000000003', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.matches (id, organizer_id, game_id, meeting_place_id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, preferred_language_id)
VALUES (
  '33333333-3333-3333-3333-333333330009',
  '00000000-0000-0000-0000-000000000002',
  (SELECT id FROM public.games WHERE slug = 'badminton'),
  (SELECT id FROM public.meeting_places WHERE name = 'Kurisummoodu Badminton Arena'),
  CURRENT_DATE + 1,
  '18:00',
  60,
  4,
  1,
  'open',
  'recruiting',
  (SELECT id FROM public.languages WHERE code = 'ml')
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330009', '00000000-0000-0000-0000-000000000002', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.matches (id, organizer_id, game_id, meeting_place_id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, preferred_language_id)
VALUES (
  '33333333-3333-3333-3333-333333330010',
  '00000000-0000-0000-0000-000000000011',
  (SELECT id FROM public.games WHERE slug = 'badminton'),
  (SELECT id FROM public.meeting_places WHERE name = 'Kurisummoodu Badminton Arena'),
  CURRENT_DATE + 2,
  '19:00',
  60,
  4,
  2,
  'open',
  'full',
  (SELECT id FROM public.languages WHERE code = 'ml')
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330010', '00000000-0000-0000-0000-000000000011', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330010', '00000000-0000-0000-0000-000000000004', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.matches (id, organizer_id, game_id, meeting_place_id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, preferred_language_id)
VALUES (
  '33333333-3333-3333-3333-333333330011',
  '00000000-0000-0000-0000-000000000002',
  (SELECT id FROM public.games WHERE slug = 'badminton'),
  (SELECT id FROM public.meeting_places WHERE name = 'Kurisummoodu Badminton Arena'),
  CURRENT_DATE - 1,
  '18:00',
  60,
  2,
  0,
  'open',
  'completed',
  (SELECT id FROM public.languages WHERE code = 'ml')
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330011', '00000000-0000-0000-0000-000000000002', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.matches (id, organizer_id, game_id, meeting_place_id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, preferred_language_id)
VALUES (
  '33333333-3333-3333-3333-333333330012',
  '00000000-0000-0000-0000-000000000004',
  (SELECT id FROM public.games WHERE slug = 'chess'),
  (SELECT id FROM public.meeting_places WHERE name = 'Municipal Public Park & Pavilion'),
  CURRENT_DATE + 1,
  '16:00',
  60,
  2,
  0,
  'open',
  'recruiting',
  (SELECT id FROM public.languages WHERE code = 'ml')
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330012', '00000000-0000-0000-0000-000000000004', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.matches (id, organizer_id, game_id, meeting_place_id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, preferred_language_id)
VALUES (
  '33333333-3333-3333-3333-333333330013',
  '00000000-0000-0000-0000-000000000137',
  (SELECT id FROM public.games WHERE slug = 'chess'),
  (SELECT id FROM public.meeting_places WHERE name = 'Perunna Community Centre'),
  CURRENT_DATE + 2,
  '16:30',
  60,
  2,
  0,
  'open',
  'recruiting',
  (SELECT id FROM public.languages WHERE code = 'ml')
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330013', '00000000-0000-0000-0000-000000000137', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.matches (id, organizer_id, game_id, meeting_place_id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, preferred_language_id)
VALUES (
  '33333333-3333-3333-3333-333333330014',
  '00000000-0000-0000-0000-000000000004',
  (SELECT id FROM public.games WHERE slug = 'chess'),
  (SELECT id FROM public.meeting_places WHERE name = 'Municipal Public Park & Pavilion'),
  CURRENT_DATE - 2,
  '16:00',
  60,
  2,
  1,
  'open',
  'completed',
  (SELECT id FROM public.languages WHERE code = 'ml')
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330014', '00000000-0000-0000-0000-000000000004', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.matches (id, organizer_id, game_id, meeting_place_id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, preferred_language_id)
VALUES (
  '33333333-3333-3333-3333-333333330015',
  '00000000-0000-0000-0000-000000000006',
  (SELECT id FROM public.games WHERE slug = 'carrom'),
  (SELECT id FROM public.meeting_places WHERE name = 'Perunna Community Centre'),
  CURRENT_DATE + 1,
  '17:00',
  60,
  4,
  2,
  'open',
  'recruiting',
  (SELECT id FROM public.languages WHERE code = 'ml')
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330015', '00000000-0000-0000-0000-000000000006', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.matches (id, organizer_id, game_id, meeting_place_id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, preferred_language_id)
VALUES (
  '33333333-3333-3333-3333-333333330016',
  '00000000-0000-0000-0000-000000000012',
  (SELECT id FROM public.games WHERE slug = 'table-tennis'),
  (SELECT id FROM public.meeting_places WHERE name = 'Vazhappally Recreation Club'),
  CURRENT_DATE + 3,
  '17:30',
  60,
  2,
  0,
  'open',
  'recruiting',
  (SELECT id FROM public.languages WHERE code = 'ml')
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330016', '00000000-0000-0000-0000-000000000012', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.matches (id, organizer_id, game_id, meeting_place_id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, preferred_language_id)
VALUES (
  '33333333-3333-3333-3333-333333330017',
  '00000000-0000-0000-0000-000000000013',
  (SELECT id FROM public.games WHERE slug = 'basketball'),
  (SELECT id FROM public.meeting_places WHERE name = 'Vazhappally Community Sports Court'),
  CURRENT_DATE + 2,
  '17:00',
  60,
  10,
  5,
  'open',
  'recruiting',
  (SELECT id FROM public.languages WHERE code = 'ml')
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330017', '00000000-0000-0000-0000-000000000013', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.matches (id, organizer_id, game_id, meeting_place_id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, preferred_language_id)
VALUES (
  '33333333-3333-3333-3333-333333330018',
  '00000000-0000-0000-0000-000000000007',
  (SELECT id FROM public.games WHERE slug = 'volleyball'),
  (SELECT id FROM public.meeting_places WHERE name = 'Vazhappally Community Sports Court'),
  CURRENT_DATE + 4,
  '16:30',
  60,
  12,
  6,
  'open',
  'recruiting',
  (SELECT id FROM public.languages WHERE code = 'ml')
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330018', '00000000-0000-0000-0000-000000000007', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.matches (id, organizer_id, game_id, meeting_place_id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, preferred_language_id)
VALUES (
  '33333333-3333-3333-3333-333333330019',
  '00000000-0000-0000-0000-000000000002',
  (SELECT id FROM public.games WHERE slug = 'pubg'),
  NULL,
  CURRENT_DATE + 1,
  '20:00',
  60,
  4,
  2,
  'open',
  'recruiting',
  (SELECT id FROM public.languages WHERE code = 'ml')
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330019', '00000000-0000-0000-0000-000000000002', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.matches (id, organizer_id, game_id, meeting_place_id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, preferred_language_id)
VALUES (
  '33333333-3333-3333-3333-333333330020',
  '00000000-0000-0000-0000-000000000001',
  (SELECT id FROM public.games WHERE slug = 'pubg'),
  NULL,
  CURRENT_DATE + 1,
  '21:30',
  60,
  4,
  1,
  'approval',
  'recruiting',
  (SELECT id FROM public.languages WHERE code = 'ml')
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330020', '00000000-0000-0000-0000-000000000001', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.matches (id, organizer_id, game_id, meeting_place_id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, preferred_language_id)
VALUES (
  '33333333-3333-3333-3333-333333330021',
  '00000000-0000-0000-0000-000000000014',
  (SELECT id FROM public.games WHERE slug = 'pubg'),
  NULL,
  CURRENT_DATE + 2,
  '20:30',
  60,
  4,
  2,
  'open',
  'full',
  (SELECT id FROM public.languages WHERE code = 'ml')
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330021', '00000000-0000-0000-0000-000000000014', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330021', '00000000-0000-0000-0000-000000000005', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.matches (id, organizer_id, game_id, meeting_place_id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, preferred_language_id)
VALUES (
  '33333333-3333-3333-3333-333333330022',
  '00000000-0000-0000-0000-000000000005',
  (SELECT id FROM public.games WHERE slug = 'free-fire'),
  NULL,
  CURRENT_DATE + 1,
  '19:30',
  60,
  4,
  1,
  'open',
  'recruiting',
  (SELECT id FROM public.languages WHERE code = 'ml')
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330022', '00000000-0000-0000-0000-000000000005', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.matches (id, organizer_id, game_id, meeting_place_id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, preferred_language_id)
VALUES (
  '33333333-3333-3333-3333-333333330023',
  '00000000-0000-0000-0000-000000000015',
  (SELECT id FROM public.games WHERE slug = 'free-fire'),
  NULL,
  CURRENT_DATE - 1,
  '20:00',
  60,
  4,
  2,
  'open',
  'completed',
  (SELECT id FROM public.languages WHERE code = 'ml')
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330023', '00000000-0000-0000-0000-000000000015', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.matches (id, organizer_id, game_id, meeting_place_id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, preferred_language_id)
VALUES (
  '33333333-3333-3333-3333-333333330024',
  '00000000-0000-0000-0000-000000000003',
  (SELECT id FROM public.games WHERE slug = 'valorant'),
  NULL,
  CURRENT_DATE + 2,
  '21:00',
  60,
  5,
  2,
  'open',
  'recruiting',
  (SELECT id FROM public.languages WHERE code = 'ml')
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330024', '00000000-0000-0000-0000-000000000003', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;

INSERT INTO public.matches (id, organizer_id, game_id, meeting_place_id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, preferred_language_id)
VALUES (
  '33333333-3333-3333-3333-333333330025',
  '00000000-0000-0000-0000-000000000016',
  (SELECT id FROM public.games WHERE slug = 'tennis'),
  (SELECT id FROM public.meeting_places WHERE name = 'Changanassery Tennis & Recreation Courts'),
  CURRENT_DATE + 3,
  '07:00',
  60,
  2,
  0,
  'open',
  'recruiting',
  (SELECT id FROM public.languages WHERE code = 'ml')
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('33333333-3333-3333-3333-333333330025', '00000000-0000-0000-0000-000000000016', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;
COMMIT;