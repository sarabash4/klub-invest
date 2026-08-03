"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createAdminProject,
  deleteAdminProject,
  listAdminProjects,
  updateAdminProject,
} from "@/features/projects/services/admin-project-service";
import type { UpsertProjectInput } from "@/features/projects/types/admin-project.types";
import { useSupabaseClient } from "@/hooks/use-supabase-client";
import { requireSupabaseClient } from "@/lib/supabase/require-client";

const QUERY_KEY = ["admin-projects"];

export function useAdminProjects() {
  const supabase = useSupabaseClient();
  const queryClient = useQueryClient();

  const projectsQuery = useQuery({
    queryKey: QUERY_KEY,
    queryFn: () => listAdminProjects(requireSupabaseClient(supabase)),
  });

  const createMutation = useMutation({
    mutationFn: (payload: UpsertProjectInput) =>
      createAdminProject(requireSupabaseClient(supabase), payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpsertProjectInput }) =>
      updateAdminProject(requireSupabaseClient(supabase), id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteAdminProject(requireSupabaseClient(supabase), id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  });

  return {
    projectsQuery,
    createMutation,
    updateMutation,
    deleteMutation,
  };
}
