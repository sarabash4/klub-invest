import type { SupabaseClient } from "@supabase/supabase-js";

import { getPublicProjects } from "@/features/projects/services/project-service";
import type { HomePageData } from "@/features/home/types/home.types";
import type { Database } from "@/types/database";

export async function getHomePageData(client: SupabaseClient<Database>): Promise<HomePageData> {
  const [featuredProjects, apartmentsResult] = await Promise.all([
    getPublicProjects(client),
    client.from("apartments").select("status").eq("is_public", true),
  ]);

  if (apartmentsResult.error) {
    throw new Error(`Failed to load home statistics: ${apartmentsResult.error.message}`);
  }

  const apartmentStatuses = apartmentsResult.data ?? [];
  const sold = apartmentStatuses.filter((item) => item.status === "sold").length;
  const activeProjects = featuredProjects.filter((project) => project.status === "active").length;

  return {
    stats: [
      {
        label: "Apartments Built",
        value: String(apartmentStatuses.length),
      },
      {
        label: "Units Sold",
        value: String(sold),
      },
      {
        label: "Active Projects",
        value: String(activeProjects),
      },
      {
        label: "Years of Experience",
        value: "25",
      },
    ],
    featuredProjects: featuredProjects.slice(0, 2),
    testimonials: [],
  };
}
