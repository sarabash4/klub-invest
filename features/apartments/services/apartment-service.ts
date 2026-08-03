import type { SupabaseClient } from "@supabase/supabase-js";

import type {
  ApartmentFilters,
  ApartmentSummary,
} from "@/features/apartments/types/apartment.types";
import type { Database } from "@/types/database";

type ApartmentSelectRow = Database["public"]["Tables"]["apartments"]["Row"] & {
  building:
    | {
        name: string;
        project: {
          name: string;
        } | null;
      }
    | null;
  apartment_images:
    | Array<{
        storage_path: string;
        sort_order: number;
        is_cover: boolean;
      }>
    | null;
};

function pickCoverImage(
  images: ApartmentSelectRow["apartment_images"],
  floorPlanPath: string | null,
) {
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

export async function getPublicApartments(
  client: SupabaseClient<Database>,
  filters: ApartmentFilters = {},
): Promise<ApartmentSummary[]> {
  let query = client
    .from("apartments")
    .select(
      "id, apartment_number, floor, bedrooms, bathrooms, area_sqm, price, status, floor_plan_path, created_at, building:buildings(name, project:projects(name)), apartment_images(storage_path, sort_order, is_cover)",
    )
    .eq("is_public", true);

  if (filters.status && filters.status !== "all") {
    query = query.eq("status", filters.status);
  }

  if (typeof filters.bedrooms === "number") {
    query = query.eq("bedrooms", filters.bedrooms);
  }

  if (typeof filters.minPrice === "number") {
    query = query.gte("price", filters.minPrice);
  }

  if (typeof filters.maxPrice === "number") {
    query = query.lte("price", filters.maxPrice);
  }

  const sortBy = filters.sortBy ?? "newest";

  if (sortBy === "price_asc") {
    query = query.order("price", { ascending: true });
  } else if (sortBy === "price_desc") {
    query = query.order("price", { ascending: false });
  } else if (sortBy === "area_desc") {
    query = query.order("area_sqm", { ascending: false });
  } else {
    query = query.order("created_at", { ascending: false });
  }

  const { data, error } = await query;

  if (error) {
    throw new Error(`Failed to load apartments: ${error.message}`);
  }

  const rows = (data ?? []) as unknown as ApartmentSelectRow[];

  return rows.map((row) => ({
    id: row.id,
    projectName: row.building?.project?.name ?? "Project",
    buildingName: row.building?.name ?? "Building",
    apartmentNumber: row.apartment_number,
    floor: row.floor,
    bedrooms: row.bedrooms,
    bathrooms: row.bathrooms,
    areaSqm: row.area_sqm,
    price: row.price,
    status: row.status,
    coverImage: pickCoverImage(row.apartment_images, row.floor_plan_path),
    createdAt: row.created_at,
  }));
}
