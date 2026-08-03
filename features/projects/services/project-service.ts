import type { SupabaseClient } from "@supabase/supabase-js";

import type { ProjectSummary } from "@/features/projects/types/project.types";
import type { Database, Json } from "@/types/database";

type ProjectSelectRow = Database["public"]["Tables"]["projects"]["Row"] & {
  buildings:
    | Array<{
        id: string;
        apartments: Array<{ id: string }> | null;
      }>
    | null;
};

function mapAmenities(value: Json): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is string => typeof item === "string");
}

function mapProgress(status: ProjectSummary["status"]): number {
  if (status === "completed") {
    return 100;
  }

  if (status === "active") {
    return 65;
  }

  if (status === "on_hold") {
    return 40;
  }

  return 15;
}

export async function getPublicProjects(
  client: SupabaseClient<Database>,
): Promise<ProjectSummary[]> {
  const { data, error } = await client
    .from("projects")
    .select(
      "id, name, slug, description, location, status, cover_image_path, completion_date, starting_price, amenities, buildings(id, apartments(id))",
    )
    .eq("is_public", true)
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Failed to load projects: ${error.message}`);
  }

  const rows = (data ?? []) as unknown as ProjectSelectRow[];

  return rows.map((row) => {
    const buildings = row.buildings ?? [];
    const apartmentCount = buildings.reduce((total, building) => {
      return total + (building.apartments?.length ?? 0);
    }, 0);

    return {
      id: row.id,
      name: row.name,
      slug: row.slug,
      description: row.description ?? "No description yet.",
      location: row.location,
      status: row.status,
      coverImage: row.cover_image_path ?? "",
      completionDate: row.completion_date ?? new Date().toISOString().slice(0, 10),
      startingPrice: row.starting_price ?? 0,
      buildingCount: buildings.length,
      apartmentCount,
      amenities: mapAmenities(row.amenities),
      progress: mapProgress(row.status),
    };
  });
}
