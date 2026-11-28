import { clerkClient } from '@clerk/express';
import { isSupabaseAdminConfigured } from '../config/env.js';
import { getSupabaseAdmin, getSupabasePublicClient } from '../config/supabase.js';
import { AppError } from '../middleware/errorHandler.js';
import type { CompleteOnboardingInput } from '../validators/onboarding.validator.js';

export async function getOnboardingOptions() {
  const supabase = isSupabaseAdminConfigured()
    ? getSupabaseAdmin()
    : getSupabasePublicClient();

  const [gamesRes, areasRes, languagesRes] = await Promise.all([
    supabase
      .from('games')
      .select(
        'id, slug, name, description, icon_name, default_players, requires_physical_location, supports_gaming_id, game_categories(slug, name)'
      )
      .eq('is_active', true)
      .order('name', { ascending: true }),
    supabase
      .from('areas')
      .select('id, slug, name')
      .eq('is_active', true)
      .order('name', { ascending: true }),
    supabase
      .from('languages')
      .select('id, code, name')
      .eq('is_active', true)
      .order('name', { ascending: true }),
  ]);

  if (gamesRes.error) throw new AppError(gamesRes.error.message, 500);
  if (areasRes.error) throw new AppError(areasRes.error.message, 500);
  if (languagesRes.error) throw new AppError(languagesRes.error.message, 500);

  return {
    games: gamesRes.data ?? [],
    areas: areasRes.data ?? [],
    languages: languagesRes.data ?? [],
  };
}

export async function ensureProfileForClerkUser(clerkUserId: string) {
  if (!isSupabaseAdminConfigured()) {
    throw new AppError(
      'SUPABASE_SECRET_KEY is required on the backend to sync profiles.',
      503
    );
  }

  const supabase = getSupabaseAdmin();

  const { data: existing, error: fetchError } = await supabase
    .from('profiles')
    .select(
      'id, clerk_user_id, display_name, avatar_url, role, age_group, area_id, bio, onboarding_completed, account_status, created_at'
    )
    .eq('clerk_user_id', clerkUserId)
    .maybeSingle();

  if (fetchError) {
    throw new AppError(fetchError.message, 500);
  }

  if (existing) {
    return existing;
  }

  // Fetch display name & avatar from Clerk (never trust client-supplied values)
  const clerkUser = await clerkClient.users.getUser(clerkUserId);
  const fullName = [clerkUser.firstName, clerkUser.lastName]
    .filter(Boolean)
    .join(' ')
    .trim();
  const displayName =
    fullName || clerkUser.username || 'TeamUp Player';

  const { data: created, error: insertError } = await supabase
    .from('profiles')
    .upsert(
      {
        clerk_user_id: clerkUserId,
        display_name: displayName,
        avatar_url: clerkUser.imageUrl ?? null,
        role: 'player',
        onboarding_completed: false,
        is_demo_profile: false,
        is_login_enabled: true,
      },
      { onConflict: 'clerk_user_id' }
    )
    .select(
      'id, clerk_user_id, display_name, avatar_url, role, age_group, area_id, bio, onboarding_completed, account_status, created_at'
    )
    .single();

  if (insertError) {
    throw new AppError(insertError.message, 500);
  }

  return created;
}

export async function completeUserOnboarding(
  clerkUserId: string,
  input: CompleteOnboardingInput
) {
  const profile = await ensureProfileForClerkUser(clerkUserId);
  const supabase = getSupabaseAdmin();

  // Verify selected games exist and check if any requires physical location
  const { data: selectedGames, error: gamesErr } = await supabase
    .from('games')
    .select('id, requires_physical_location')
    .in('id', input.gameIds)
    .eq('is_active', true);

  if (gamesErr) throw new AppError(gamesErr.message, 500);
  if (!selectedGames || selectedGames.length !== input.gameIds.length) {
    throw new AppError('One or more selected games are invalid.', 400);
  }

  const needsPhysicalArea = selectedGames.some(
    (g) => g.requires_physical_location
  );

  if (needsPhysicalArea && !input.areaId) {
    throw new AppError(
      'Please select your local Changanassery area for physical games.',
      400
    );
  }

  if (input.areaId) {
    const { data: area, error: areaErr } = await supabase
      .from('areas')
      .select('id')
      .eq('id', input.areaId)
      .eq('is_active', true)
      .maybeSingle();

    if (areaErr) throw new AppError(areaErr.message, 500);
    if (!area) throw new AppError('Selected area is invalid.', 400);
  }

  const { data: langs, error: langErr } = await supabase
    .from('languages')
    .select('id')
    .in('id', input.languageIds)
    .eq('is_active', true);

  if (langErr) throw new AppError(langErr.message, 500);
  if (!langs || langs.length !== input.languageIds.length) {
    throw new AppError('One or more selected languages are invalid.', 400);
  }

  // Update profile
  const { data: updatedProfile, error: updateErr } = await supabase
    .from('profiles')
    .update({
      age_group: input.ageGroup,
      area_id: needsPhysicalArea ? input.areaId : input.areaId ?? null,
      onboarding_completed: true,
    })
    .eq('id', profile.id)
    .select(
      'id, clerk_user_id, display_name, avatar_url, role, age_group, area_id, bio, onboarding_completed, account_status'
    )
    .single();

  if (updateErr) throw new AppError(updateErr.message, 500);

  // Replace player_games and player_languages cleanly
  await supabase.from('player_games').delete().eq('profile_id', profile.id);
  const { error: pgErr } = await supabase.from('player_games').insert(
    input.gameIds.map((gameId) => ({
      profile_id: profile.id,
      game_id: gameId,
    }))
  );
  if (pgErr) throw new AppError(pgErr.message, 500);

  await supabase
    .from('player_languages')
    .delete()
    .eq('profile_id', profile.id);
  const { error: plErr } = await supabase.from('player_languages').insert(
    input.languageIds.map((languageId) => ({
      profile_id: profile.id,
      language_id: languageId,
    }))
  );
  if (plErr) throw new AppError(plErr.message, 500);

  return updatedProfile;
}
