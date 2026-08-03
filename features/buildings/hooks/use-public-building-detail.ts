"use client";

import { useQuery } from "@tanstack/react-query";

import { getPublicBuildingDetailBySlug } from "@/features/buildings/services/public-building-detail-service";
import { useSupabaseClient } from "@/hooks/use-supabase-client";
import { requireSupabaseClient } from "@/lib/supabase/require-client";

export function usePublicBuildingDetail(slug: string) {
  const supabase = useSupabaseClient();

  return useQuery({
    queryKey: ["public-building-detail", slug],
    queryFn: () => getPublicBuildingDetailBySlug(requireSupabaseClient(supabase), slug),
    enabled: slug.length > 0,
  });
}
