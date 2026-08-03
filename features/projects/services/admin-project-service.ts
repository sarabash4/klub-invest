import type { SupabaseClient } from "@supabase/supabase-js";

import type {
  AdminProject,
  UpsertProjectInput,
} from "@/features/projects/types/admin-project.types";
import type { Database } from "@/types/database";

function mapProject(row: Database["public"]["Tables"]["projects"]["Row"]): AdminProject {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description ?? "",
    coverImageUrl: row.cover_image_path ?? "",
    location: row.location,
    status: row.status,
    startingPrice: row.starting_price ?? 0,
    completionDate: row.completion_date ?? new Date().toISOString().slice(0, 10),
    isPublic: row.is_public,
    displayOrder: row.display_order,
  };
}

export async function listAdminProjects(
  client: SupabaseClient<Database>,
): Promise<AdminProject[]> {
  const { data, error } = await client
    .from("projects")
    .select("*")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Failed to load projects: ${error.message}`);
  }

  return (data ?? []).map(mapProject);
}

export async function createAdminProject(
  client: SupabaseClient<Database>,
  payload: UpsertProjectInput,
) {
  const { error } = await client.from("projects").insert({
    name: payload.name,
    slug: payload.slug,
    description: payload.description ?? null,
    cover_image_path: payload.coverImageUrl?.trim() || null,
    location: payload.location,
    status: payload.status,
    starting_price: payload.startingPrice,
    completion_date: payload.completionDate,
    is_public: payload.isPublic,
    display_order: payload.displayOrder,
    amenities: [],
  });

  if (error) {
    throw new Error(`Failed to create project: ${error.message}`);
  }
}

export async function updateAdminProject(
  client: SupabaseClient<Database>,
  id: string,
  payload: UpsertProjectInput,
) {
  const { error } = await client
    .from("projects")
    .update({
      name: payload.name,
      slug: payload.slug,
      description: payload.description ?? null,
      cover_image_path: payload.coverImageUrl?.trim() || null,
      location: payload.location,
      status: payload.status,
      starting_price: payload.startingPrice,
      completion_date: payload.completionDate,
      is_public: payload.isPublic,
      display_order: payload.displayOrder,
    })
    .eq("id", id);

  if (error) {
    throw new Error(`Failed to update project: ${error.message}`);
  }
}

export async function deleteAdminProject(client: SupabaseClient<Database>, id: string) {
  const { error } = await client.from("projects").delete().eq("id", id);

  if (error) {
    throw new Error(`Failed to delete project: ${error.message}`);
  }
}
