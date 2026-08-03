"use client";

import { useQuery } from "@tanstack/react-query";

import { getHomePageData } from "@/features/home/services/home-service";
import { useSupabaseClient } from "@/hooks/use-supabase-client";
import { requireSupabaseClient } from "@/lib/supabase/require-client";

export function useHomePageData() {
  const supabase = useSupabaseClient();

  return useQuery({
    queryKey: ["home-page-data"],
    queryFn: () => getHomePageData(requireSupabaseClient(supabase)),
  });
}
