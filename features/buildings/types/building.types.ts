import type { Database } from "@/types/database";

export type BuildingStatus = Database["public"]["Enums"]["building_status"];

export type ProjectOption = {
  id: string;
  name: string;
};

export type AdminBuilding = {
  id: string;
  projectId: string;
  projectName: string;
  name: string;
  slug: string;
  floors: number;
  description: string;
  coverImageUrl: string;
  status: BuildingStatus;
  constructionProgress: number;
  isPublic: boolean;
  displayOrder: number;
};

export type UpsertBuildingInput = {
  projectId: string;
  name: string;
  slug: string;
  floors: number;
  description?: string | undefined;
  coverImageUrl?: string | undefined;
  status: BuildingStatus;
  constructionProgress: number;
  isPublic: boolean;
  displayOrder: number;
};
