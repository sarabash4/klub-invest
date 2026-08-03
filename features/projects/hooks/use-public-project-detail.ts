"use client";

import { useQuery } from "@tanstack/react-query";

import { getPublicProjectDetailBySlug } from "@/features/projects/services/project-detail-service";
import { useSupabaseClient } from "@/hooks/use-supabase-client";
import { requireSupabaseClient } from "@/lib/supabase/require-client";

export function usePublicProjectDetail(slug: string) {
  const supabase = useSupabaseClient();

  return useQuery({
    queryKey: ["public-project-detail", slug],
    queryFn: () => getPublicProjectDetailBySlug(requireSupabaseClient(supabase), slug),
    enabled: slug.length > 0,
  });
}
