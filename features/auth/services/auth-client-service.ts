import type { SupabaseClient } from "@supabase/supabase-js";

import type { LoginSchema } from "@/features/auth/schemas/login-schema";
import type { Database } from "@/types/database";

export async function signInWithEmailAndPassword(
  client: SupabaseClient<Database>,
  credentials: LoginSchema,
) {
  return client.auth.signInWithPassword(credentials);
}

export async function signOut(client: SupabaseClient<Database>) {
  return client.auth.signOut();
}
