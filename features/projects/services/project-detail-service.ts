import type { SupabaseClient } from "@supabase/supabase-js";

import type { PublicProjectDetail } from "@/features/projects/types/project-detail.types";
import type { Database, Json } from "@/types/database";

type ProjectRow = Database["public"]["Tables"]["projects"]["Row"];
type BuildingRow = Database["public"]["Tables"]["buildings"]["Row"] & {
  apartments: Array<{
    id: string;
    status: Database["public"]["Enums"]["apartment_status"];
  }> | null;
};

function mapAmenities(value: Json): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is string => typeof item === "string");
}

export async function getPublicProjectDetailBySlug(
  client: SupabaseClient<Database>,
  slug: string,
): Promise<PublicProjectDetail | null> {
  const { data: projectData, error: projectError } = await client
    .from("projects")
    .select(
      "id, name, slug, description, location, status, cover_image_path, completion_date, starting_price, amenities",
    )
    .eq("slug", slug)
    .eq("is_public", true)
    .maybeSingle();

  if (projectError) {
    throw new Error(`Failed to load project detail: ${projectError.message}`);
  }

  if (!projectData) {
    return null;
  }

  const { data: buildingsData, error: buildingsError } = await client
    .from("buildings")
    .select(
      "id, name, slug, status, floors, construction_progress, apartments(id, status)",
    )
    .eq("project_id", projectData.id)
    .eq("is_public", true)
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (buildingsError) {
    throw new Error(`Failed to load project buildings: ${buildingsError.message}`);
  }

  const project = projectData as ProjectRow;
  const buildingRows = (buildingsData ?? []) as unknown as BuildingRow[];

  const buildings = buildingRows.map((building) => {
    const apartments = building.apartments ?? [];
    const availableApartmentCount = apartments.filter(
      (apartment) => apartment.status === "available",
    ).length;

    return {
      id: building.id,
      name: building.name,
      slug: building.slug,
      status: building.status,
      floors: building.floors,
      constructionProgress: building.construction_progress,
      apartmentCount: apartments.length,
      availableApartmentCount,
      coverImage: "",
    };
  });

  const apartmentCount = buildings.reduce((total, building) => total + building.apartmentCount, 0);

  return {
    id: project.id,
    name: project.name,
    slug: project.slug,
    description: project.description ?? "",
    location: project.location,
    status: project.status,
    coverImage: project.cover_image_path ?? "",
    completionDate: project.completion_date,
    startingPrice: project.starting_price,
    amenities: mapAmenities(project.amenities),
    buildingCount: buildings.length,
    apartmentCount,
    buildings,
  };
}
