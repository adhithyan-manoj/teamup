import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { env } from './env.js';

let adminClient: SupabaseClient | null = null;

export function getSupabaseAdmin(): SupabaseClient {
  if (!env.supabaseUrl || !env.supabaseSecretKey) {
    throw new Error(
      'Supabase admin client is not configured. Set SUPABASE_URL and SUPABASE_SECRET_KEY.'
    );
  }

  if (!adminClient) {
    adminClient = createClient(env.supabaseUrl, env.supabaseSecretKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });
  }

  return adminClient;
}

export function getSupabasePublicClient(): SupabaseClient {
  if (!env.supabaseUrl || !env.supabasePublishableKey) {
    throw new Error(
      'Supabase public client is not configured. Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY.'
    );
  }

  return createClient(env.supabaseUrl, env.supabasePublishableKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

export function createSupabaseUserClient(clerkToken: string): SupabaseClient {
  if (!env.supabaseUrl || !env.supabasePublishableKey) {
    throw new Error(
      'Supabase client is not configured. Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY.'
    );
  }

  return createClient(env.supabaseUrl, env.supabasePublishableKey, {
    accessToken: async () => clerkToken,
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
