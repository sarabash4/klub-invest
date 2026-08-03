"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createBuilding,
  deleteBuilding,
  listAdminBuildings,
  listProjectsForOptions,
  updateBuilding,
} from "@/features/buildings/services/building-service";
import type { UpsertBuildingInput } from "@/features/buildings/types/building.types";
import { useSupabaseClient } from "@/hooks/use-supabase-client";
import { requireSupabaseClient } from "@/lib/supabase/require-client";

const BUILDINGS_QUERY_KEY = ["admin-buildings"];
const PROJECT_OPTIONS_QUERY_KEY = ["admin-project-options"];

export function useAdminBuildings() {
  const supabase = useSupabaseClient();
  const queryClient = useQueryClient();

  const buildingsQuery = useQuery({
    queryKey: BUILDINGS_QUERY_KEY,
    queryFn: () => listAdminBuildings(requireSupabaseClient(supabase)),
  });

  const projectOptionsQuery = useQuery({
    queryKey: PROJECT_OPTIONS_QUERY_KEY,
    queryFn: () => listProjectsForOptions(requireSupabaseClient(supabase)),
  });

  const createMutation = useMutation({
    mutationFn: (payload: UpsertBuildingInput) =>
      createBuilding(requireSupabaseClient(supabase), payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: BUILDINGS_QUERY_KEY }),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpsertBuildingInput }) =>
      updateBuilding(requireSupabaseClient(supabase), id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: BUILDINGS_QUERY_KEY }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteBuilding(requireSupabaseClient(supabase), id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: BUILDINGS_QUERY_KEY }),
  });

  return {
    buildingsQuery,
    projectOptionsQuery,
    createMutation,
    updateMutation,
    deleteMutation,
  };
}
