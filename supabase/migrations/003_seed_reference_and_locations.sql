-- Phase 3: Reference Data - Area Proximity and 8 Meeting Places

-- 1. Area Proximity
WITH a AS (
  SELECT id, slug FROM public.areas
)
INSERT INTO public.area_proximity (area_id_1, area_id_2, proximity_score)
VALUES
  -- Changanassery Town
  ((SELECT id FROM a WHERE slug = 'changanassery-town'), (SELECT id FROM a WHERE slug = 'changanassery-town'), 1.00),
  ((SELECT id FROM a WHERE slug = 'changanassery-town'), (SELECT id FROM a WHERE slug = 'perunna'), 0.90),
  ((SELECT id FROM a WHERE slug = 'changanassery-town'), (SELECT id FROM a WHERE slug = 'vazhappally'), 0.85),
  ((SELECT id FROM a WHERE slug = 'changanassery-town'), (SELECT id FROM a WHERE slug = 'kurisummoodu'), 0.80),
  -- Perunna
  ((SELECT id FROM a WHERE slug = 'perunna'), (SELECT id FROM a WHERE slug = 'changanassery-town'), 0.90),
  ((SELECT id FROM a WHERE slug = 'perunna'), (SELECT id FROM a WHERE slug = 'perunna'), 1.00),
  ((SELECT id FROM a WHERE slug = 'perunna'), (SELECT id FROM a WHERE slug = 'vazhappally'), 0.75),
  ((SELECT id FROM a WHERE slug = 'perunna'), (SELECT id FROM a WHERE slug = 'kurisummoodu'), 0.85),
  -- Vazhappally
  ((SELECT id FROM a WHERE slug = 'vazhappally'), (SELECT id FROM a WHERE slug = 'changanassery-town'), 0.85),
  ((SELECT id FROM a WHERE slug = 'vazhappally'), (SELECT id FROM a WHERE slug = 'perunna'), 0.75),
  ((SELECT id FROM a WHERE slug = 'vazhappally'), (SELECT id FROM a WHERE slug = 'vazhappally'), 1.00),
  ((SELECT id FROM a WHERE slug = 'vazhappally'), (SELECT id FROM a WHERE slug = 'kurisummoodu'), 0.70),
  -- Kurisummoodu
  ((SELECT id FROM a WHERE slug = 'kurisummoodu'), (SELECT id FROM a WHERE slug = 'changanassery-town'), 0.80),
  ((SELECT id FROM a WHERE slug = 'kurisummoodu'), (SELECT id FROM a WHERE slug = 'perunna'), 0.85),
  ((SELECT id FROM a WHERE slug = 'kurisummoodu'), (SELECT id FROM a WHERE slug = 'vazhappally'), 0.70),
  ((SELECT id FROM a WHERE slug = 'kurisummoodu'), (SELECT id FROM a WHERE slug = 'kurisummoodu'), 1.00)
ON CONFLICT (area_id_1, area_id_2) DO UPDATE
SET proximity_score = EXCLUDED.proximity_score;

-- 2. Eight Predefined Demonstration Meeting Locations
WITH a AS (
  SELECT id, slug FROM public.areas
)
INSERT INTO public.meeting_places (id, name, area_id, place_type, address, description, is_active)
VALUES
  ('11111111-1111-1111-1111-111111110001', 'Changanassery Municipal Turf', (SELECT id FROM a WHERE slug = 'changanassery-town'), 'turf', 'Near Central Junction, Changanassery Town', 'Popular artificial turf ground for 5s/7s football and box cricket.', true),
  ('11111111-1111-1111-1111-111111110002', 'Perunna Sports Complex Ground', (SELECT id FROM a WHERE slug = 'perunna'), 'ground', 'Opposite NSS College, Perunna', 'Large open ground for cricket, football, and volleyball.', true),
  ('11111111-1111-1111-1111-111111110003', 'Vazhappally Community Sports Court', (SELECT id FROM a WHERE slug = 'vazhappally'), 'court', 'Temple Road, Vazhappally', 'Multi-sport outdoor court with basketball rings and volleyball net.', true),
  ('11111111-1111-1111-1111-111111110004', 'Kurisummoodu Badminton Arena', (SELECT id FROM a WHERE slug = 'kurisummoodu'), 'court', 'Kurisummoodu Junction', 'Indoor wooden court facility for badminton and table tennis.', true),
  ('11111111-1111-1111-1111-111111110005', 'Municipal Public Park & Pavilion', (SELECT id FROM a WHERE slug = 'changanassery-town'), 'park', 'Civil Station Road, Changanassery Town', 'Scenic green park with shaded benches ideal for chess and casual gatherings.', true),
  ('11111111-1111-1111-1111-111111110006', 'Perunna Community Centre', (SELECT id FROM a WHERE slug = 'perunna'), 'community_centre', 'Subramanya Swamy Temple Road, Perunna', 'Spacious community hall hosting indoor games including carrom and chess.', true),
  ('11111111-1111-1111-1111-111111110007', 'Vazhappally Recreation Club', (SELECT id FROM a WHERE slug = 'vazhappally'), 'community_centre', 'Near Vazhappally Bridge', 'Recreational club room with pool tables, carrom boards, and table tennis.', true),
  ('11111111-1111-1111-1111-111111110008', 'Changanassery Tennis & Recreation Courts', (SELECT id FROM a WHERE slug = 'changanassery-town'), 'court', 'Bypass Road, Changanassery Town', 'Synthetic tennis court suitable for singles and doubles matches.', true)
ON CONFLICT (id) DO NOTHING;

-- 3. Meeting Place Compatible Games
WITH mp AS (
  SELECT id, name FROM public.meeting_places
),
g AS (
  SELECT id, slug FROM public.games
)
INSERT INTO public.meeting_place_games (meeting_place_id, game_id)
VALUES
  -- Municipal Turf (Football, Cricket)
  ((SELECT id FROM mp WHERE name = 'Changanassery Municipal Turf'), (SELECT id FROM g WHERE slug = 'football')),
  ((SELECT id FROM mp WHERE name = 'Changanassery Municipal Turf'), (SELECT id FROM g WHERE slug = 'cricket')),
  -- Perunna Sports Complex Ground (Football, Cricket, Volleyball)
  ((SELECT id FROM mp WHERE name = 'Perunna Sports Complex Ground'), (SELECT id FROM g WHERE slug = 'football')),
  ((SELECT id FROM mp WHERE name = 'Perunna Sports Complex Ground'), (SELECT id FROM g WHERE slug = 'cricket')),
  ((SELECT id FROM mp WHERE name = 'Perunna Sports Complex Ground'), (SELECT id FROM g WHERE slug = 'volleyball')),
  -- Vazhappally Community Sports Court (Basketball, Volleyball)
  ((SELECT id FROM mp WHERE name = 'Vazhappally Community Sports Court'), (SELECT id FROM g WHERE slug = 'basketball')),
  ((SELECT id FROM mp WHERE name = 'Vazhappally Community Sports Court'), (SELECT id FROM g WHERE slug = 'volleyball')),
  -- Kurisummoodu Badminton Arena (Badminton, Table tennis)
  ((SELECT id FROM mp WHERE name = 'Kurisummoodu Badminton Arena'), (SELECT id FROM g WHERE slug = 'badminton')),
  ((SELECT id FROM mp WHERE name = 'Kurisummoodu Badminton Arena'), (SELECT id FROM g WHERE slug = 'table-tennis')),
  -- Municipal Public Park (Chess, Carrom)
  ((SELECT id FROM mp WHERE name = 'Municipal Public Park & Pavilion'), (SELECT id FROM g WHERE slug = 'chess')),
  ((SELECT id FROM mp WHERE name = 'Municipal Public Park & Pavilion'), (SELECT id FROM g WHERE slug = 'carrom')),
  -- Perunna Community Centre (Chess, Carrom, Table tennis)
  ((SELECT id FROM mp WHERE name = 'Perunna Community Centre'), (SELECT id FROM g WHERE slug = 'chess')),
  ((SELECT id FROM mp WHERE name = 'Perunna Community Centre'), (SELECT id FROM g WHERE slug = 'carrom')),
  ((SELECT id FROM mp WHERE name = 'Perunna Community Centre'), (SELECT id FROM g WHERE slug = 'table-tennis')),
  -- Vazhappally Recreation Club (Pool, Carrom, Table tennis)
  ((SELECT id FROM mp WHERE name = 'Vazhappally Recreation Club'), (SELECT id FROM g WHERE slug = 'pool')),
  ((SELECT id FROM mp WHERE name = 'Vazhappally Recreation Club'), (SELECT id FROM g WHERE slug = 'carrom')),
  ((SELECT id FROM mp WHERE name = 'Vazhappally Recreation Club'), (SELECT id FROM g WHERE slug = 'table-tennis')),
  -- Changanassery Tennis Courts (Tennis)
  ((SELECT id FROM mp WHERE name = 'Changanassery Tennis & Recreation Courts'), (SELECT id FROM g WHERE slug = 'tennis'))
ON CONFLICT (meeting_place_id, game_id) DO NOTHING;
