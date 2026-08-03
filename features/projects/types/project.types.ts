export type ProjectStatus = "planning" | "active" | "completed" | "on_hold";

export type ProjectSummary = {
  id: string;
  name: string;
  slug: string;
  description: string;
  location: string;
  status: ProjectStatus;
  coverImage: string;
  completionDate: string;
  startingPrice: number;
  buildingCount: number;
  apartmentCount: number;
  amenities: string[];
  progress: number;
};
