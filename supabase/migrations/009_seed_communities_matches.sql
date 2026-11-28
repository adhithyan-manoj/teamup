BEGIN;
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
COMMIT;
BEGIN;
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