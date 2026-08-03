"use client";

import { useQuery } from "@tanstack/react-query";

import { getPublicApartments } from "@/features/apartments/services/apartment-service";
import type { ApartmentFilters } from "@/features/apartments/types/apartment.types";
import { useSupabaseClient } from "@/hooks/use-supabase-client";
import { requireSupabaseClient } from "@/lib/supabase/require-client";

export function usePublicApartments(filters: ApartmentFilters = {}) {
  const supabase = useSupabaseClient();

  return useQuery({
    queryKey: ["public-apartments", filters],
    queryFn: () => getPublicApartments(requireSupabaseClient(supabase), filters),
  });
}
