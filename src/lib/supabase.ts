import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    /^https?:\/\//i.test(supabaseUrl.trim()) &&
    supabaseAnonKey.trim().length > 10,
);

let cachedServerClient: SupabaseClient | null = null;

/**
 * Stateless read-only Supabase client safe for high-concurrency SSR/ISR.
 * Uses a 5-second timeout and Next.js ISR caching so bursts of traffic never
 * flood the database or stall serverless workers.
 */
export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;

  if (!cachedServerClient) {
    cachedServerClient = createClient(
      supabaseUrl.trim(),
      supabaseAnonKey.trim(),
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
          detectSessionInUrl: false,
        },
        global: {
          fetch: (input, init) => {
            const timeoutSignal =
              typeof AbortSignal !== "undefined" && "timeout" in AbortSignal
                ? AbortSignal.timeout(5000)
                : undefined;
            return fetch(input, {
              ...init,
              signal: init?.signal ?? timeoutSignal,
              next: { revalidate: 60 },
            });
          },
        },
      },
    );
  }

  return cachedServerClient;
}

export { sanitizeUrl, splitParagraphs } from "@/lib/utils";
