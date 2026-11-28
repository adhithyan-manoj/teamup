import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabasePublishableKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || '';

export function isSupabaseConfigured(): boolean {
  return Boolean(supabaseUrl && supabasePublishableKey);
}

export const supabasePublic: SupabaseClient | null = isSupabaseConfigured()
  ? createClient(supabaseUrl, supabasePublishableKey)
  : null;

export function createClerkSupabaseClient(
  getToken: () => Promise<string | null>
): SupabaseClient {
  if (!isSupabaseConfigured()) {
    throw new Error(
      'Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.'
    );
  }

  return createClient(supabaseUrl, supabasePublishableKey, {
    accessToken: async () => (await getToken()) ?? null,
  });
}

export function subscribeToMessages(
  conversationId: string,
  onNewMessage: (message: any) => void
) {
  if (!supabasePublic) return () => {};

  const channel = supabasePublic
    .channel(`messages:${conversationId}`)
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'messages',
        filter: `conversation_id=eq.${conversationId}`,
      },
      (payload) => {
        onNewMessage(payload.new);
      }
    )
    .subscribe();

  return () => {
    supabasePublic.removeChannel(channel);
  };
}

export function subscribeToNotifications(
  recipientId: string,
  onNewNotification: (notification: any) => void
) {
  if (!supabasePublic) return () => {};

  const channel = supabasePublic
    .channel(`notifications:${recipientId}`)
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'notifications',
        filter: `recipient_id=eq.${recipientId}`,
      },
      (payload) => {
        onNewNotification(payload.new);
      }
    )
    .subscribe();

  return () => {
    supabasePublic.removeChannel(channel);
  };
}
