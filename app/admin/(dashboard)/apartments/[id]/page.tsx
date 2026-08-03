import { notFound } from "next/navigation";

import { AdminApartmentDetailView } from "@/features/apartments/components/admin-apartment-detail-view";
import { getAdminApartmentDetailById } from "@/features/apartments/services/admin-apartment-detail-service";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type ApartmentDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ApartmentDetailPage({ params }: ApartmentDetailPageProps) {
  const { id } = await params;
  const supabase = await createSupabaseServerClient();
  const apartment = await getAdminApartmentDetailById(supabase, id);

  if (!apartment) {
    notFound();
  }

  return <AdminApartmentDetailView apartment={apartment} />;
}
