"use client";

import { useQuery } from "@tanstack/react-query";

import { getPublicProjects } from "@/features/projects/services/project-service";
import { useSupabaseClient } from "@/hooks/use-supabase-client";
import { requireSupabaseClient } from "@/lib/supabase/require-client";

export function usePublicProjects() {
  const supabase = useSupabaseClient();

  return useQuery({
    queryKey: ["public-projects"],
    queryFn: () => getPublicProjects(requireSupabaseClient(supabase)),
  });
}
