import type { SupabaseClient } from "@supabase/supabase-js";

import type { PublicApartmentDetail } from "@/features/apartments/types/apartment-detail.types";
import type { Database, Json } from "@/types/database";

type ApartmentDetailRow = Database["public"]["Tables"]["apartments"]["Row"] & {
  building:
    | (Database["public"]["Tables"]["buildings"]["Row"] & {
        project: Database["public"]["Tables"]["projects"]["Row"] | null;
      })
    | null;
  apartment_images:
    | Array<{
        storage_path: string;
        sort_order: number;
        is_cover: boolean;
      }>
    | null;
};

function mapAmenities(value: Json): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is string => typeof item === "string");
}

function pickCoverImage(
  images: ApartmentDetailRow["apartment_images"],
  floorPlanPath: string | null,
): string {
  if (!images || images.length === 0) {
    return floorPlanPath ?? "";
  }

  const sorted = [...images].sort((a, b) => {
    if (a.is_cover && !b.is_cover) {
      return -1;
    }
    if (!a.is_cover && b.is_cover) {
      return 1;
    }
    return a.sort_order - b.sort_order;
  });

  return sorted[0]?.storage_path ?? floorPlanPath ?? "";
}

export async function getPublicApartmentDetailById(
  client: SupabaseClient<Database>,
  apartmentId: string,
): Promise<PublicApartmentDetail | null> {
  const { data, error } = await client
    .from("apartments")
    .select(
      "id, apartment_number, status, floor, bedrooms, bathrooms, area_sqm, price, description, amenities, floor_plan_path, created_at, building:buildings(id, name, slug, status, floors, description, construction_progress, project:projects(id, name, slug, status, location, description, cover_image_path, completion_date, starting_price)), apartment_images(storage_path, sort_order, is_cover)",
    )
    .eq("id", apartmentId)
    .eq("is_public", true)
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to load apartment detail: ${error.message}`);
  }

  if (!data) {
    return null;
  }

  const row = data as unknown as ApartmentDetailRow;
  const building = row.building;
  const project = building?.project;

  if (!building || !project) {
    return null;
  }

  return {
    id: row.id,
    apartmentNumber: row.apartment_number,
    status: row.status,
    floor: row.floor,
    bedrooms: row.bedrooms,
    bathrooms: row.bathrooms,
    areaSqm: row.area_sqm,
    price: row.price,
    description: row.description ?? "",
    amenities: mapAmenities(row.amenities),
    coverImage: pickCoverImage(row.apartment_images, row.floor_plan_path),
    floorPlanUrl: row.floor_plan_path ?? "",
    createdAt: row.created_at,
    building: {
      id: building.id,
      name: building.name,
      slug: building.slug,
      status: building.status,
      floors: building.floors,
      description: building.description ?? "",
      coverImage: building.cover_image_path ?? "",
      constructionProgress: building.construction_progress,
    },
    project: {
      id: project.id,
      name: project.name,
      slug: project.slug,
      status: project.status,
      location: project.location,
      description: project.description ?? "",
      coverImage: project.cover_image_path ?? "",
      completionDate: project.completion_date,
      startingPrice: project.starting_price,
    },
  };
}
