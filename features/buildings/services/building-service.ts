import type { SupabaseClient } from "@supabase/supabase-js";

import type {
  AdminBuilding,
  ProjectOption,
  UpsertBuildingInput,
} from "@/features/buildings/types/building.types";
import type { Database } from "@/types/database";

type BuildingRow = Database["public"]["Tables"]["buildings"]["Row"] & {
  project: { id: string; name: string } | null;
};

function mapBuilding(row: BuildingRow): AdminBuilding {
  return {
    id: row.id,
    projectId: row.project_id,
    projectName: row.project?.name ?? "Unknown Project",
    name: row.name,
    slug: row.slug,
    floors: row.floors,
    description: row.description ?? "",
    coverImageUrl: row.cover_image_path ?? "",
    status: row.status,
    constructionProgress: row.construction_progress,
    isPublic: row.is_public,
    displayOrder: row.display_order,
  };
}

export async function listProjectsForOptions(
  client: SupabaseClient<Database>,
): Promise<ProjectOption[]> {
  const { data, error } = await client
    .from("projects")
    .select("id, name")
    .order("name", { ascending: true });

  if (error) {
    throw new Error(`Failed to load project options: ${error.message}`);
  }

  return (data ?? []).map((item) => ({
    id: item.id,
    name: item.name,
  }));
}

export async function listAdminBuildings(
  client: SupabaseClient<Database>,
): Promise<AdminBuilding[]> {
  const { data, error } = await client
    .from("buildings")
    .select("*, project:projects(id, name)")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Failed to load buildings: ${error.message}`);
  }

  return ((data ?? []) as unknown as BuildingRow[]).map(mapBuilding);
}

export async function createBuilding(
  client: SupabaseClient<Database>,
  payload: UpsertBuildingInput,
) {
  const { error } = await client.from("buildings").insert({
    project_id: payload.projectId,
    name: payload.name,
    slug: payload.slug,
    floors: payload.floors,
    description: payload.description ?? null,
    cover_image_path: payload.coverImageUrl?.trim() || null,
    status: payload.status,
    construction_progress: payload.constructionProgress,
    is_public: payload.isPublic,
    display_order: payload.displayOrder,
  });

  if (error) {
    throw new Error(`Failed to create building: ${error.message}`);
  }
}

export async function updateBuilding(
  client: SupabaseClient<Database>,
  id: string,
  payload: UpsertBuildingInput,
) {
  const { error } = await client
    .from("buildings")
    .update({
      project_id: payload.projectId,
      name: payload.name,
      slug: payload.slug,
      floors: payload.floors,
      description: payload.description ?? null,
      cover_image_path: payload.coverImageUrl?.trim() || null,
      status: payload.status,
      construction_progress: payload.constructionProgress,
      is_public: payload.isPublic,
      display_order: payload.displayOrder,
    })
    .eq("id", id);

  if (error) {
    throw new Error(`Failed to update building: ${error.message}`);
  }
}

export async function deleteBuilding(client: SupabaseClient<Database>, id: string) {
  const { error } = await client.from("buildings").delete().eq("id", id);

  if (error) {
    throw new Error(`Failed to delete building: ${error.message}`);
  }
}
