import type { SupabaseClient } from "@supabase/supabase-js";

import type { PublicBuildingDetail } from "@/features/buildings/types/public-building-detail.types";
import type { Database } from "@/types/database";

type BuildingRow = Database["public"]["Tables"]["buildings"]["Row"] & {
  project: {
    id: string;
    name: string;
    slug: string;
    status: Database["public"]["Enums"]["project_status"];
    location: string;
  } | null;
};

type ApartmentRow = Database["public"]["Tables"]["apartments"]["Row"] & {
  apartment_images:
    | Array<{
        storage_path: string;
        sort_order: number;
        is_cover: boolean;
      }>
    | null;
};

function pickCoverImage(
  images: ApartmentRow["apartment_images"],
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

export async function getPublicBuildingDetailBySlug(
  client: SupabaseClient<Database>,
  slug: string,
): Promise<PublicBuildingDetail | null> {
  const { data: buildingData, error: buildingError } = await client
    .from("buildings")
    .select(
      "id, name, slug, status, floors, description, construction_progress, project:projects(id, name, slug, status, location)",
    )
    .eq("slug", slug)
    .eq("is_public", true)
    .maybeSingle();

  if (buildingError) {
    throw new Error(`Failed to load building detail: ${buildingError.message}`);
  }

  if (!buildingData) {
    return null;
  }

  const building = buildingData as unknown as BuildingRow;
  if (!building.project) {
    return null;
  }

  const { data: apartmentsData, error: apartmentsError } = await client
    .from("apartments")
    .select(
      "id, apartment_number, floor, bedrooms, bathrooms, area_sqm, price, status, floor_plan_path, apartment_images(storage_path, sort_order, is_cover)",
    )
    .eq("building_id", building.id)
    .eq("is_public", true)
    .order("created_at", { ascending: false });

  if (apartmentsError) {
    throw new Error(`Failed to load building apartments: ${apartmentsError.message}`);
  }

  const apartments = ((apartmentsData ?? []) as unknown as ApartmentRow[]).map((apartment) => ({
    id: apartment.id,
    apartmentNumber: apartment.apartment_number,
    floor: apartment.floor,
    bedrooms: apartment.bedrooms,
    bathrooms: apartment.bathrooms,
    areaSqm: apartment.area_sqm,
    price: apartment.price,
    status: apartment.status,
    coverImage: pickCoverImage(apartment.apartment_images, apartment.floor_plan_path),
  }));

  return {
    id: building.id,
    name: building.name,
    slug: building.slug,
    status: building.status,
    floors: building.floors,
    description: building.description ?? "",
    coverImage: "",
    constructionProgress: building.construction_progress,
    apartments,
    project: {
      id: building.project.id,
      name: building.project.name,
      slug: building.project.slug,
      status: building.project.status,
      location: building.project.location,
    },
  };
}
