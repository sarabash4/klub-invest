import type { Database } from "@/types/database";

export type ProjectStatus = Database["public"]["Enums"]["project_status"];

export type AdminProject = {
  id: string;
  name: string;
  slug: string;
  description: string;
  coverImageUrl: string;
  location: string;
  status: ProjectStatus;
  startingPrice: number;
  completionDate: string;
  isPublic: boolean;
  displayOrder: number;
};

export type UpsertProjectInput = {
  name: string;
  slug: string;
  description?: string | undefined;
  coverImageUrl?: string | undefined;
  location: string;
  status: ProjectStatus;
  startingPrice: number;
  completionDate: string;
  isPublic: boolean;
  displayOrder: number;
};
