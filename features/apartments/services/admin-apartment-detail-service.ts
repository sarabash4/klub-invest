import type { SupabaseClient } from "@supabase/supabase-js";

import type { AdminApartmentDetail } from "@/features/apartments/types/admin-apartment-detail.types";
import type { Database, Json } from "@/types/database";

type ApartmentDetailRow = Database["public"]["Tables"]["apartments"]["Row"] & {
  building:
    | {
        name: string;
        project: { name: string } | null;
      }
    | null;
  apartment_images:
    | Array<{
        storage_path: string;
        is_cover: boolean;
        sort_order: number;
      }>
    | null;
};

function mapAmenities(value: Json): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is string => typeof item === "string");
}

export async function getAdminApartmentDetailById(
  client: SupabaseClient<Database>,
  apartmentId: string,
): Promise<AdminApartmentDetail | null> {
  const { data, error } = await client
    .from("apartments")
    .select(
      "*, building:buildings(name, project:projects(name)), apartment_images(storage_path, is_cover, sort_order)",
    )
    .eq("id", apartmentId)
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to load apartment detail: ${error.message}`);
  }

  if (!data) {
    return null;
  }

  const row = data as unknown as ApartmentDetailRow;
  const sortedImages = [...(row.apartment_images ?? [])].sort((a, b) => {
    if (a.is_cover && !b.is_cover) {
      return -1;
    }
    if (!a.is_cover && b.is_cover) {
      return 1;
    }
    return a.sort_order - b.sort_order;
  });

  const coverImage = sortedImages.at(0)?.storage_path ?? "";

  return {
    id: row.id,
    apartmentNumber: row.apartment_number,
    projectName: row.building?.project?.name ?? "Unknown Project",
    buildingName: row.building?.name ?? "Unknown Building",
    floor: row.floor,
    bedrooms: row.bedrooms,
    bathrooms: row.bathrooms,
    areaSqm: row.area_sqm,
    price: row.price,
    status: row.status,
    description: row.description ?? "",
    coverImageUrl: coverImage,
    floorPlanUrl: row.floor_plan_path ?? "",
    amenities: mapAmenities(row.amenities),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
