import { readFileSync, writeFileSync } from 'fs';

// 1. Profiles multi-row
const pLines = readFileSync('scripts/group_profiles.sql', 'utf8')
  .split(';\n')
  .filter((s) => s.includes('INSERT INTO public.profiles'))
  .map((s) => {
    const m = s.match(/VALUES\s*\(([\s\S]*?)\)\s*ON CONFLICT/);
    return m ? '(' + m[1].trim() + ')' : null;
  })
  .filter(Boolean);

const multiProfiles =
  'INSERT INTO public.profiles (id, clerk_user_id, display_name, role, age_group, area_id, bio, onboarding_completed, account_status, is_demo_profile, is_login_enabled)\nVALUES\n' +
  pLines.join(',\n') +
  '\nON CONFLICT (id) DO NOTHING;';
writeFileSync('scripts/multi_profiles.sql', multiProfiles);

// 2. Player Games multi-row
const pgLines = readFileSync('scripts/group_player_games.sql', 'utf8')
  .split(';\n')
  .filter((s) => s.includes('INSERT INTO public.player_games'))
  .map((s) => {
    const m = s.match(/VALUES\s*\(([\s\S]*?)\)\s*ON CONFLICT/);
    return m ? '(' + m[1].trim() + ')' : null;
  })
  .filter(Boolean);
const multiPg =
  'INSERT INTO public.player_games (profile_id, game_id, skill_level, playing_style)\nVALUES\n' +
  pgLines.join(',\n') +
  '\nON CONFLICT (profile_id, game_id) DO NOTHING;';
writeFileSync('scripts/multi_player_games.sql', multiPg);

// 3. Player Langs multi-row
const plLines = readFileSync('scripts/group_player_langs.sql', 'utf8')
  .split(';\n')
  .filter((s) => s.includes('INSERT INTO public.player_languages'))
  .map((s) => {
    const m = s.match(/VALUES\s*\(([\s\S]*?)\)\s*ON CONFLICT/);
    return m ? '(' + m[1].trim() + ')' : null;
  })
  .filter(Boolean);
const multiPl =
  'INSERT INTO public.player_languages (profile_id, language_id)\nVALUES\n' +
  plLines.join(',\n') +
  '\nON CONFLICT (profile_id, language_id) DO NOTHING;';
writeFileSync('scripts/multi_player_langs.sql', multiPl);

// 4. Player Avail multi-row
const paLines = readFileSync('scripts/group_player_avail.sql', 'utf8')
  .split(';\n')
  .filter((s) => s.includes('INSERT INTO public.player_availability'))
  .map((s) => {
    const m = s.match(/VALUES\s*\(([\s\S]*?)\)/);
    return m ? '(' + m[1].trim() + ')' : null;
  })
  .filter(Boolean);

const schedLines = paLines.filter((l) => l.includes("'scheduled'"));
const instLines = paLines.filter((l) => l.includes("'instant'"));
const multiSched =
  'INSERT INTO public.player_availability (profile_id, availability_type, day_of_week, start_time, end_time)\nVALUES\n' +
  schedLines.join(',\n') +
  ';';
const multiInst =
  'INSERT INTO public.player_availability (profile_id, availability_type, expires_at)\nVALUES\n' +
  instLines.join(',\n') +
  ';';
writeFileSync('scripts/multi_player_avail.sql', multiSched + '\n' + multiInst);

// 5. Gaming Profiles multi-row
const gpLines = readFileSync('scripts/group_gaming_profiles.sql', 'utf8')
  .split(';\n')
  .filter((s) => s.includes('INSERT INTO public.gaming_profiles'))
  .map((s) => {
    const m = s.match(/VALUES\s*\(([\s\S]*?)\)\s*ON CONFLICT/);
    return m ? '(' + m[1].trim() + ')' : null;
  })
  .filter(Boolean);
const multiGp =
  'INSERT INTO public.gaming_profiles (profile_id, game_id, in_game_name, player_id)\nVALUES\n' +
  gpLines.join(',\n') +
  '\nON CONFLICT (profile_id, game_id) DO NOTHING;';
writeFileSync('scripts/multi_gaming_profiles.sql', multiGp);

console.log('Multi-row files generated successfully!');
