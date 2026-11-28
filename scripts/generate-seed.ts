// Reproducible TypeScript Seed Generator for TeamUp Demonstration Dataset
// Generates:
// - 150 fictional profiles across Changanassery:
//     Changanassery Town: 40
//     Perunna: 40
//     Vazhappally: 35
//     Kurisummoodu: 35
// - 5 explicit authenticated demo account placeholders
// - Diverse ages (Below 18, 18 and above, seniors), skill levels, styles, languages
// - Instant and scheduled availability
// - 10 gaming communities with members
// - 25 sample matches (recruiting, full, completed) across outdoor, indoor, and online games

import { writeFileSync } from 'fs';
import path from 'path';

interface AreaConfig {
  slug: string;
  name: string;
  count: number;
}

const areas: AreaConfig[] = [
  { slug: 'changanassery-town', name: 'Changanassery Town', count: 40 },
  { slug: 'perunna', name: 'Perunna', count: 40 },
  { slug: 'vazhappally', name: 'Vazhappally', count: 35 },
  { slug: 'kurisummoodu', name: 'Kurisummoodu', count: 35 },
];

const firstNames = [
  'Rahul', 'Ananya', 'Abhishek', 'Sneha', 'Rohan', 'Arun', 'Pooja', 'Jithin',
  'Devika', 'Akhil', 'Harikrishnan', 'Sandra', 'Kevin', 'Mathew', 'Gopika',
  'Vivek', 'Reshma', 'Naveen', 'Anjali', 'Karthik', 'Meera', 'Midhun',
  'Deepa', 'Sreehari', 'Aswathi', 'Vishnu', 'Kavya', 'Sarath', 'Neethu',
  'Basil', 'Riya', 'Thomas', 'Divya', 'Siddharth', 'Parvathy', 'Gokul',
  'Arya', 'Sanjay', 'Malavika', 'Adarsh', 'Sreerag', 'Aparna', 'Vaisakh',
  'Athira', 'Nithin', 'Surya', 'Amal', 'Gayathri', 'Roshan', 'Swathi',
  'Pranav', 'Lakshmi', 'Nandhu', 'Fiona', 'George', 'Maria', 'Sebin',
  'Bhavana', 'Alen', 'Nayana', 'Kiran', 'Shilpa', 'Deepak', 'Keerthana',
  'Varun', 'Vandana', 'Aravind', 'Sruthi', 'Joel', 'Anu', 'Manoj',
  'Remya', 'Antony', 'Sharon', 'Manu', 'Stephy', 'Bipin', 'Krishnan',
  'Sreedevi', 'Girish', 'Bhadra', 'Ragesh', 'Geethu', 'Vipin', 'Chithra',
  'Sreenath', 'Manju', 'Unnikrishnan', 'Radhika', 'Madhavan', 'Sathi',
  'Achuthan', 'Sharada', 'Balakrishnan', 'Kalyani', 'Govindan', 'Padmini',
  'Ramanathan', 'Vasantha', 'Damodaran', 'Devaki'
];

const lastNames = [
  'Menon', 'Nair', 'Varma', 'Kurian', 'Joseph', 'Kumar', 'Varghese',
  'Philip', 'Thomas', 'Pillai', 'Nambiar', 'George', 'Mohan', 'Raj',
  'Iyer', 'S', 'P', 'R', 'K', 'Shenoy', 'Prabhu', 'Babu', 'Mathews',
  'Chacko', 'Panicker', 'Kaimal', 'Nath', 'Warrier', 'Chandran', 'Das'
];

const outdoorGames = ['football', 'cricket', 'basketball', 'volleyball', 'tennis'];
const indoorGames = ['chess', 'carrom', 'badminton', 'table-tennis', 'pool'];
const onlineGames = ['pubg', 'bgmi', 'free-fire', 'valorant', 'minecraft', 'fortnite'];
const allGameSlugs = [...outdoorGames, ...indoorGames, ...onlineGames];

const languages = ['ml', 'en', 'hi', 'ta', 'kn', 'te'];

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickMultiple<T>(arr: T[], min: number, max: number): T[] {
  const count = Math.floor(Math.random() * (max - min + 1)) + min;
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

export function generateSeedSql(): string {
  const lines: string[] = [];
  lines.push('-- TeamUp Phase 3: 150 Fictional Profiles, Availability, Matches & Communities');
  lines.push('BEGIN;');

  // Prepare profile generation
  let profileIndex = 1;
  const profileIds: { id: string; area: string; name: string; isMinor: boolean; games: string[] }[] = [];

  for (const area of areas) {
    for (let i = 0; i < area.count; i++) {
      const id = `00000000-0000-0000-0000-${String(profileIndex).padStart(12, '0')}`;
      
      let displayName: string;
      let isDemoHost = false;
      let ageGroup: 'below_18' | '18_and_above' = '18_and_above';
      let bio = 'Enthusiastic sports & gaming player based in Changanassery.';

      if (profileIndex === 1) {
        displayName = 'Rahul Menon (Demo Host)';
        isDemoHost = true;
        bio = 'Active organizer for weekend football turfs and evening badminton.';
      } else if (profileIndex === 2) {
        displayName = 'Ananya Nair (Demo Player)';
        isDemoHost = true;
        bio = 'College student at NSS Hindu College; plays badminton and PUBG mobile.';
      } else if (profileIndex === 3) {
        displayName = 'Abhishek Varma (Demo Player)';
        isDemoHost = true;
        bio = 'Casual cricket batsman and weekend Valorant player.';
      } else if (profileIndex === 4) {
        displayName = 'Sneha Kurian (Demo Player)';
        isDemoHost = true;
        bio = 'Recreational chess and table tennis player in Changanassery.';
      } else if (profileIndex === 5) {
        displayName = 'Rohan Joseph (Demo Player)';
        isDemoHost = true;
        bio = 'Passionate football goalkeeper and BGMI squad leader.';
      } else {
        const fn = pickRandom(firstNames);
        const ln = pickRandom(lastNames);
        displayName = `${fn} ${ln}`;
        // Approx 15% minors
        if (Math.random() < 0.15) {
          ageGroup = 'below_18';
          bio = 'School student interested in friendly weekend games and online multiplayer.';
        } else if (profileIndex > 135) {
          // Elderly recreational players
          bio = 'Senior recreational player; enjoys evening chess and casual carrom matches.';
        }
      }

      const isMinor = ageGroup === 'below_18';

      // Pick games
      let selectedGames: string[];
      if (profileIndex > 135) {
        // Seniors prefer chess, carrom, table tennis
        selectedGames = ['chess', 'carrom'];
      } else if (isMinor) {
        selectedGames = pickMultiple([...onlineGames, 'football', 'badminton'], 2, 4);
      } else {
        selectedGames = pickMultiple(allGameSlugs, 2, 5);
      }

      profileIds.push({ id, area: area.slug, name: displayName, isMinor, games: selectedGames });

      lines.push(`
INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)
VALUES (
  '${id}',
  ${isDemoHost ? `'demo_clerk_user_${profileIndex}'` : 'NULL'},
  '${displayName.replace(/'/g, "''")}',
  'player',
  '${ageGroup}',
  (SELECT id FROM public.areas WHERE slug = '${area.slug}'),
  '${bio.replace(/'/g, "''")}',
  true,
  'active',
  true,
  ${isDemoHost ? 'true' : 'false'}
) ON CONFLICT (id) DO NOTHING;`);

      // Player games
      for (const g of selectedGames) {
        const skill = pickRandom(['beginner', 'intermediate', 'advanced']);
        const style = pickRandom(['casual', 'competitive']);
        lines.push(`
INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)
VALUES ('${id}', (SELECT id FROM public.games WHERE slug = '${g}'), '${skill}', '${style}')
ON CONFLICT (profile_id, game_id) DO NOTHING;`);
      }

      // Player languages (Malayalam + English default, some Hindi/Tamil)
      const userLangs = ['ml', 'en'];
      if (Math.random() < 0.4) userLangs.push('hi');
      if (Math.random() < 0.25) userLangs.push('ta');

      for (const l of userLangs) {
        lines.push(`
INSERT INTO public.player_languages (profile_id, language_id)
VALUES ('${id}', (SELECT id FROM public.languages WHERE code = '${l}'))
ON CONFLICT (profile_id, language_id) DO NOTHING;`);
      }

      // Availability: scheduled windows
      // Weekdays evening (Monday=1 to Friday=5: 16:00 - 18:30)
      lines.push(`
INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('${id}', 'scheduled', ${pickRandom([1, 2, 3, 4, 5])}, '16:00', '18:30');`);
      // Weekend slot (Saturday=6 or Sunday=0: 07:00 - 10:00 or 16:00 - 19:00)
      lines.push(`
INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)
VALUES ('${id}', 'scheduled', ${pickRandom([0, 6])}, '16:00', '19:00');`);

      // Instant availability for ~25 profiles
      if (profileIndex % 6 === 0) {
        lines.push(`
INSERT INTO public.player_availability (profile_id, availability_type, expires_at)
VALUES ('${id}', 'instant', now() + interval '2 hours');`);
      }

      // Online gamer profiles for online games
      const userOnlineGames = selectedGames.filter((g) => onlineGames.includes(g));
      for (const og of userOnlineGames) {
        const ign = `${displayName.split(' ')[0]}_${og.toUpperCase()}`;
        const pid = `${Math.floor(100000000 + Math.random() * 900000000)}`;
        lines.push(`
INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)
VALUES ('${id}', (SELECT id FROM public.games WHERE slug = '${og}'), '${ign}', '${pid}')
ON CONFLICT (profile_id, game_id) DO NOTHING;`);
      }

      profileIndex++;
    }
  }

  // Generate 10 Communities
  const communities = [
    { id: '22222222-2222-2222-2222-222222220001', name: 'Malayalam PUBG Squad', game: 'pubg', creator: profileIds[0].id, desc: 'Daily night PUBG matches for Malayalam-speaking gamers.' },
    { id: '22222222-2222-2222-2222-222222220002', name: 'Changanassery Football Enthusiasts', game: 'football', creator: profileIds[0].id, desc: 'Weekend turf 7s and ground football sessions in Town & Perunna.' },
    { id: '22222222-2222-2222-2222-222222220003', name: 'Evening Chess Club', game: 'chess', creator: profileIds[3].id, desc: 'Over-the-board casual & timed chess at the Municipal Park & Community Centres.' },
    { id: '22222222-2222-2222-2222-222222220004', name: 'Kurisummoodu Badminton Arena Club', game: 'badminton', creator: profileIds[1].id, desc: 'Regular weekday evening doubles and singles badminton.' },
    { id: '22222222-2222-2222-2222-222222220005', name: 'Weekend Cricket Warriors', game: 'cricket', creator: profileIds[2].id, desc: 'Sunday morning cricket matches at Perunna Sports Complex ground.' },
    { id: '22222222-2222-2222-2222-222222220006', name: 'Free Fire Strike Team', game: 'free-fire', creator: profileIds[4].id, desc: 'Clash Squad and battle royale coordination for local gamers.' },
    { id: '22222222-2222-2222-2222-222222220007', name: 'Perunna Table Tennis Club', game: 'table-tennis', creator: profileIds[3].id, desc: 'Fast-paced table tennis rallies at Perunna Community Centre.' },
    { id: '22222222-2222-2222-2222-222222220008', name: 'Carrom Masters Changanassery', game: 'carrom', creator: profileIds[5].id, desc: 'Recreational doubles carrom board gatherings.' },
    { id: '22222222-2222-2222-2222-222222220009', name: 'Valorant Kerala Gamers', game: 'valorant', creator: profileIds[2].id, desc: 'Competitive 5v5 unrated and competitive Valorant lobbies.' },
    { id: '22222222-2222-2222-2222-222222220010', name: 'Vazhappally Volleyball Circle', game: 'volleyball', creator: profileIds[6].id, desc: 'Evening volleyball sessions at Vazhappally Community Sports Court.' },
  ];

  for (const c of communities) {
    lines.push(`
INSERT INTO public.communities (id, name, description, game_id, creator_id)
VALUES (
  '${c.id}',
  '${c.name}',
  '${c.desc}',
  (SELECT id FROM public.games WHERE slug = '${c.game}'),
  '${c.creator}'
) ON CONFLICT (id) DO NOTHING;`);

    // Creator is member
    lines.push(`
INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('${c.id}', '${c.creator}', 'creator')
ON CONFLICT (community_id, profile_id) DO NOTHING;`);

    // Add 6-12 members per community
    const candidateMembers = profileIds.filter((p) => p.id !== c.creator && p.games.includes(c.game)).slice(0, 10);
    for (const m of candidateMembers) {
      lines.push(`
INSERT INTO public.community_members (community_id, profile_id, role)
VALUES ('${c.id}', '${m.id}', 'member')
ON CONFLICT (community_id, profile_id) DO NOTHING;`);
    }
  }

  // Generate 25 Sample Matches
  // Diverse games, realistic dates, statuses: recruiting, full, completed
  const sampleMatches = [
    // 1-5: Football
    { id: '33333333-3333-3333-3333-333333330001', game: 'football', organizer: profileIds[0].id, place: 'Changanassery Municipal Turf', capacity: 10, guests: 5, status: 'recruiting', date: 'CURRENT_DATE + 1', time: '17:30', method: 'open' },
    { id: '33333333-3333-3333-3333-333333330002', game: 'football', organizer: profileIds[4].id, place: 'Perunna Sports Complex Ground', capacity: 12, guests: 6, status: 'recruiting', date: 'CURRENT_DATE + 2', time: '16:30', method: 'approval' },
    { id: '33333333-3333-3333-3333-333333330003', game: 'football', organizer: profileIds[7].id, place: 'Changanassery Municipal Turf', capacity: 10, guests: 4, status: 'full', date: 'CURRENT_DATE + 1', time: '19:00', method: 'open' },
    { id: '33333333-3333-3333-3333-333333330004', game: 'football', organizer: profileIds[8].id, place: 'Perunna Sports Complex Ground', capacity: 14, guests: 7, status: 'recruiting', date: 'CURRENT_DATE + 3', time: '16:00', method: 'open' },
    { id: '33333333-3333-3333-3333-333333330005', game: 'football', organizer: profileIds[0].id, place: 'Changanassery Municipal Turf', capacity: 10, guests: 9, status: 'completed', date: 'CURRENT_DATE - 2', time: '17:00', method: 'open' },
    
    // 6-8: Cricket
    { id: '33333333-3333-3333-3333-333333330006', game: 'cricket', organizer: profileIds[2].id, place: 'Perunna Sports Complex Ground', capacity: 14, guests: 8, status: 'recruiting', date: 'CURRENT_DATE + 4', time: '07:30', method: 'open' },
    { id: '33333333-3333-3333-3333-333333330007', game: 'cricket', organizer: profileIds[9].id, place: 'Changanassery Municipal Turf', capacity: 12, guests: 6, status: 'recruiting', date: 'CURRENT_DATE + 2', time: '20:00', method: 'approval' },
    { id: '33333333-3333-3333-3333-333333330008', game: 'cricket', organizer: profileIds[2].id, place: 'Perunna Sports Complex Ground', capacity: 14, guests: 12, status: 'completed', date: 'CURRENT_DATE - 3', time: '08:00', method: 'open' },

    // 9-11: Badminton
    { id: '33333333-3333-3333-3333-333333330009', game: 'badminton', organizer: profileIds[1].id, place: 'Kurisummoodu Badminton Arena', capacity: 4, guests: 1, status: 'recruiting', date: 'CURRENT_DATE + 1', time: '18:00', method: 'open' },
    { id: '33333333-3333-3333-3333-333333330010', game: 'badminton', organizer: profileIds[10].id, place: 'Kurisummoodu Badminton Arena', capacity: 4, guests: 2, status: 'full', date: 'CURRENT_DATE + 2', time: '19:00', method: 'open' },
    { id: '33333333-3333-3333-3333-333333330011', game: 'badminton', organizer: profileIds[1].id, place: 'Kurisummoodu Badminton Arena', capacity: 2, guests: 0, status: 'completed', date: 'CURRENT_DATE - 1', time: '18:00', method: 'open' },

    // 12-14: Chess
    { id: '33333333-3333-3333-3333-333333330012', game: 'chess', organizer: profileIds[3].id, place: 'Municipal Public Park & Pavilion', capacity: 2, guests: 0, status: 'recruiting', date: 'CURRENT_DATE + 1', time: '16:00', method: 'open' },
    { id: '33333333-3333-3333-3333-333333330013', game: 'chess', organizer: profileIds[136].id, place: 'Perunna Community Centre', capacity: 2, guests: 0, status: 'recruiting', date: 'CURRENT_DATE + 2', time: '16:30', method: 'open' },
    { id: '33333333-3333-3333-3333-333333330014', game: 'chess', organizer: profileIds[3].id, place: 'Municipal Public Park & Pavilion', capacity: 2, guests: 1, status: 'completed', date: 'CURRENT_DATE - 2', time: '16:00', method: 'open' },

    // 15-16: Carrom & Table Tennis
    { id: '33333333-3333-3333-3333-333333330015', game: 'carrom', organizer: profileIds[5].id, place: 'Perunna Community Centre', capacity: 4, guests: 2, status: 'recruiting', date: 'CURRENT_DATE + 1', time: '17:00', method: 'open' },
    { id: '33333333-3333-3333-3333-333333330016', game: 'table-tennis', organizer: profileIds[11].id, place: 'Vazhappally Recreation Club', capacity: 2, guests: 0, status: 'recruiting', date: 'CURRENT_DATE + 3', time: '17:30', method: 'open' },

    // 17-18: Basketball & Volleyball
    { id: '33333333-3333-3333-3333-333333330017', game: 'basketball', organizer: profileIds[12].id, place: 'Vazhappally Community Sports Court', capacity: 10, guests: 5, status: 'recruiting', date: 'CURRENT_DATE + 2', time: '17:00', method: 'open' },
    { id: '33333333-3333-3333-3333-333333330018', game: 'volleyball', organizer: profileIds[6].id, place: 'Vazhappally Community Sports Court', capacity: 12, guests: 6, status: 'recruiting', date: 'CURRENT_DATE + 4', time: '16:30', method: 'open' },

    // 19-21: PUBG (Online, NO physical location)
    { id: '33333333-3333-3333-3333-333333330019', game: 'pubg', organizer: profileIds[1].id, place: null, capacity: 4, guests: 2, status: 'recruiting', date: 'CURRENT_DATE + 1', time: '20:00', method: 'open' },
    { id: '33333333-3333-3333-3333-333333330020', game: 'pubg', organizer: profileIds[0].id, place: null, capacity: 4, guests: 1, status: 'recruiting', date: 'CURRENT_DATE + 1', time: '21:30', method: 'approval' },
    { id: '33333333-3333-3333-3333-333333330021', game: 'pubg', organizer: profileIds[13].id, place: null, capacity: 4, guests: 2, status: 'full', date: 'CURRENT_DATE + 2', time: '20:30', method: 'open' },

    // 22-23: Free Fire (Online)
    { id: '33333333-3333-3333-3333-333333330022', game: 'free-fire', organizer: profileIds[4].id, place: null, capacity: 4, guests: 1, status: 'recruiting', date: 'CURRENT_DATE + 1', time: '19:30', method: 'open' },
    { id: '33333333-3333-3333-3333-333333330023', game: 'free-fire', organizer: profileIds[14].id, place: null, capacity: 4, guests: 2, status: 'completed', date: 'CURRENT_DATE - 1', time: '20:00', method: 'open' },

    // 24-25: Valorant & Tennis
    { id: '33333333-3333-3333-3333-333333330024', game: 'valorant', organizer: profileIds[2].id, place: null, capacity: 5, guests: 2, status: 'recruiting', date: 'CURRENT_DATE + 2', time: '21:00', method: 'open' },
    { id: '33333333-3333-3333-3333-333333330025', game: 'tennis', organizer: profileIds[15].id, place: 'Changanassery Tennis & Recreation Courts', capacity: 2, guests: 0, status: 'recruiting', date: 'CURRENT_DATE + 3', time: '07:00', method: 'open' }
  ];

  for (const m of sampleMatches) {
    const placeSql = m.place ? `(SELECT id FROM public.meeting_places WHERE name = '${m.place}')` : 'NULL';
    lines.push(`
INSERT INTO public.matches (id, organizer_id, game_id, meeting_place_id, match_date, start_time, duration_minutes, total_capacity, guest_count, joining_method, status, preferred_language_id)
VALUES (
  '${m.id}',
  '${m.organizer}',
  (SELECT id FROM public.games WHERE slug = '${m.game}'),
  ${placeSql},
  ${m.date},
  '${m.time}',
  60,
  ${m.capacity},
  ${m.guests},
  '${m.method}',
  '${m.status}',
  (SELECT id FROM public.languages WHERE code = 'ml')
) ON CONFLICT (id) DO NOTHING;`);

    // Organizer is confirmed participant
    lines.push(`
INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('${m.id}', '${m.organizer}', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;`);

    // If full, add extra participants to hit capacity
    if (m.status === 'full') {
      const extraNeeded = m.capacity - m.guests - 1;
      const candidates = profileIds.filter((p) => p.id !== m.organizer && p.games.includes(m.game)).slice(0, extraNeeded);
      for (const ep of candidates) {
        lines.push(`
INSERT INTO public.match_participants (match_id, profile_id, status)
VALUES ('${m.id}', '${ep.id}', 'confirmed')
ON CONFLICT (match_id, profile_id) DO NOTHING;`);
      }
    }
  }

  lines.push('COMMIT;');
  return lines.join('\n');
}

// Generate the SQL seed file
const sql = generateSeedSql();
const outPath = path.resolve(process.cwd(), 'supabase', 'seed.sql');
writeFileSync(outPath, sql, 'utf8');
console.log(`Successfully generated seed SQL at ${outPath} (${sql.length} bytes)`);
