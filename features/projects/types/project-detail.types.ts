import type { ProjectStatus } from "@/features/projects/types/project.types";

export type PublicProjectBuildingSummary = {
  id: string;
  name: string;
  slug: string;
  status: "planning" | "active" | "completed" | "on_hold";
  floors: number;
  constructionProgress: number;
  apartmentCount: number;
  availableApartmentCount: number;
  coverImage: string;
};

export type PublicProjectDetail = {
  id: string;
  name: string;
  slug: string;
  description: string;
  location: string;
  status: ProjectStatus;
  coverImage: string;
  completionDate: string | null;
  startingPrice: number | null;
  amenities: string[];
  buildingCount: number;
  apartmentCount: number;
  buildings: PublicProjectBuildingSummary[];
};
