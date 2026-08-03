import type { SupabaseClient } from "@supabase/supabase-js";

import type {
  AdminApartment,
  BuildingOption,
  UpsertApartmentInput,
} from "@/features/apartments/types/admin-apartment.types";
import type { Database } from "@/types/database";

type ApartmentRow = Database["public"]["Tables"]["apartments"]["Row"] & {
  building:
    | {
        id: string;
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

type BuildingOptionRow = Database["public"]["Tables"]["buildings"]["Row"] & {
  project: { name: string } | null;
};

function mapApartment(row: ApartmentRow): AdminApartment {
  const coverImage = (row.apartment_images ?? []).find((item) => item.is_cover)
    ?? (row.apartment_images ?? []).at(0)
    ?? null;

  return {
    id: row.id,
    apartmentNumber: row.apartment_number,
    buildingId: row.building_id,
    buildingName: row.building?.name ?? "Unknown Building",
    projectName: row.building?.project?.name ?? "Unknown Project",
    floor: row.floor,
    bedrooms: row.bedrooms,
    bathrooms: row.bathrooms,
    areaSqm: row.area_sqm,
    price: row.price,
    status: row.status,
    description: row.description ?? "",
    coverImageUrl: coverImage?.storage_path ?? "",
    floorPlanUrl: row.floor_plan_path ?? "",
    isPublic: row.is_public,
  };
}

export async function listAdminApartments(
  client: SupabaseClient<Database>,
): Promise<AdminApartment[]> {
  const { data, error } = await client
    .from("apartments")
    .select("*, building:buildings(id, name, project:projects(name)), apartment_images(storage_path, is_cover, sort_order)")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Failed to load apartments: ${error.message}`);
  }

  return ((data ?? []) as unknown as ApartmentRow[]).map(mapApartment);
}

export async function listBuildingOptions(
  client: SupabaseClient<Database>,
): Promise<BuildingOption[]> {
  const { data, error } = await client
    .from("buildings")
    .select("id, name, project:projects(name)")
    .order("name", { ascending: true });

  if (error) {
    throw new Error(`Failed to load building options: ${error.message}`);
  }

  return ((data ?? []) as unknown as BuildingOptionRow[]).map((row) => ({
    id: row.id,
    name: row.name,
    projectName: row.project?.name ?? "Unknown Project",
  }));
}

export async function createApartment(
  client: SupabaseClient<Database>,
  payload: UpsertApartmentInput,
) {
  const { data, error } = await client
    .from("apartments")
    .insert({
      apartment_number: payload.apartmentNumber,
      building_id: payload.buildingId,
      floor: payload.floor,
      bedrooms: payload.bedrooms,
      bathrooms: payload.bathrooms,
      area_sqm: payload.areaSqm,
      price: payload.price,
      status: payload.status,
      description: payload.description ?? null,
      floor_plan_path: payload.floorPlanUrl?.trim() || null,
      is_public: payload.isPublic,
      amenities: [],
    })
    .select("id")
    .single();

  if (error) {
    throw new Error(`Failed to create apartment: ${error.message}`);
  }

  if (payload.coverImageUrl?.trim()) {
    const { error: imageError } = await client.from("apartment_images").insert({
      apartment_id: data.id,
      storage_path: payload.coverImageUrl.trim(),
      sort_order: 0,
      is_cover: true,
    });

    if (imageError) {
      throw new Error(`Apartment created, but image save failed: ${imageError.message}`);
    }
  }
}

export async function updateApartment(
  client: SupabaseClient<Database>,
  id: string,
  payload: UpsertApartmentInput,
) {
  const { error } = await client
    .from("apartments")
    .update({
      apartment_number: payload.apartmentNumber,
      building_id: payload.buildingId,
      floor: payload.floor,
      bedrooms: payload.bedrooms,
      bathrooms: payload.bathrooms,
      area_sqm: payload.areaSqm,
      price: payload.price,
      status: payload.status,
      description: payload.description ?? null,
      floor_plan_path: payload.floorPlanUrl?.trim() || null,
      is_public: payload.isPublic,
    })
    .eq("id", id);

  if (error) {
    throw new Error(`Failed to update apartment: ${error.message}`);
  }

  const { error: deleteCoverError } = await client
    .from("apartment_images")
    .delete()
    .eq("apartment_id", id)
    .eq("is_cover", true);

  if (deleteCoverError) {
    throw new Error(`Apartment updated, but old image cleanup failed: ${deleteCoverError.message}`);
  }

  if (payload.coverImageUrl?.trim()) {
    const { error: imageError } = await client.from("apartment_images").insert({
      apartment_id: id,
      storage_path: payload.coverImageUrl.trim(),
      sort_order: 0,
      is_cover: true,
    });

    if (imageError) {
      throw new Error(`Apartment updated, but new image save failed: ${imageError.message}`);
    }
  }
}

export async function deleteApartment(client: SupabaseClient<Database>, id: string) {
  const { error } = await client.from("apartments").delete().eq("id", id);

  if (error) {
    throw new Error(`Failed to delete apartment: ${error.message}`);
  }
}
