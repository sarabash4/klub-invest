"use client";

import { useSupabaseContext } from "@/providers/supabase-provider";

export function useSupabaseClient() {
  return useSupabaseContext();
}
