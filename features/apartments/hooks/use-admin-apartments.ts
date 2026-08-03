"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createApartment,
  deleteApartment,
  listAdminApartments,
  listBuildingOptions,
  updateApartment,
} from "@/features/apartments/services/admin-apartment-service";
import type { UpsertApartmentInput } from "@/features/apartments/types/admin-apartment.types";
import { useSupabaseClient } from "@/hooks/use-supabase-client";
import { requireSupabaseClient } from "@/lib/supabase/require-client";

const APARTMENTS_QUERY_KEY = ["admin-apartments"];
const BUILDING_OPTIONS_QUERY_KEY = ["admin-building-options"];

export function useAdminApartments() {
  const supabase = useSupabaseClient();
  const queryClient = useQueryClient();

  const apartmentsQuery = useQuery({
    queryKey: APARTMENTS_QUERY_KEY,
    queryFn: () => listAdminApartments(requireSupabaseClient(supabase)),
  });

  const buildingOptionsQuery = useQuery({
    queryKey: BUILDING_OPTIONS_QUERY_KEY,
    queryFn: () => listBuildingOptions(requireSupabaseClient(supabase)),
  });

  const createMutation = useMutation({
    mutationFn: (payload: UpsertApartmentInput) =>
      createApartment(requireSupabaseClient(supabase), payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: APARTMENTS_QUERY_KEY }),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpsertApartmentInput }) =>
      updateApartment(requireSupabaseClient(supabase), id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: APARTMENTS_QUERY_KEY }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteApartment(requireSupabaseClient(supabase), id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: APARTMENTS_QUERY_KEY }),
  });

  return {
    apartmentsQuery,
    buildingOptionsQuery,
    createMutation,
    updateMutation,
    deleteMutation,
  };
}
