import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "@/types/database";

export function requireSupabaseClient(client: SupabaseClient<Database> | null) {
  if (!client) {
    throw new Error(
      "Supabase environment is missing. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local.",
    );
  }

  return client;
}
