"use client";

import { useQuery } from "@tanstack/react-query";

import { getPublicApartmentDetailById } from "@/features/apartments/services/apartment-detail-service";
import { useSupabaseClient } from "@/hooks/use-supabase-client";
import { requireSupabaseClient } from "@/lib/supabase/require-client";

export function usePublicApartmentDetail(apartmentId: string) {
  const supabase = useSupabaseClient();

  return useQuery({
    queryKey: ["public-apartment-detail", apartmentId],
    queryFn: () => getPublicApartmentDetailById(requireSupabaseClient(supabase), apartmentId),
    enabled: apartmentId.length > 0,
  });
}
