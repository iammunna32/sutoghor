/// <reference types="vite/client" />
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/**
 * Browser-safe Supabase client.
 * NEVER uses SUPABASE_SERVICE_ROLE_KEY — only VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.
 */
let cachedClient: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  const url = import.meta.env?.VITE_SUPABASE_URL;
  const key = import.meta.env?.VITE_SUPABASE_ANON_KEY;
  return Boolean(
    url &&
      key &&
      !String(url).includes('your-project-ref') &&
      !String(key).includes('your-public-anon-key')
  );
}

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  if (!cachedClient) {
    cachedClient = createClient(
      import.meta.env.VITE_SUPABASE_URL,
      import.meta.env.VITE_SUPABASE_ANON_KEY,
      {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: false
        }
      }
    );
  }
  return cachedClient;
}

/**
 * Maps a staff username to a deterministic internal email used by Supabase Auth
 * while keeping the login UI strictly Username + Password.
 */
export function usernameToInternalEmail(username: string): string {
  const clean = username.trim().toLowerCase().replace(/[^a-z0-9_.-]/g, '');
  return `${clean}@staff.sutoghor.internal`;
}
