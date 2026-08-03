import type { Database } from "@/types/database";

export type ApartmentStatus = Database["public"]["Enums"]["apartment_status"];

export type BuildingOption = {
  id: string;
  name: string;
  projectName: string;
};

export type AdminApartment = {
  id: string;
  apartmentNumber: string;
  buildingId: string;
  buildingName: string;
  projectName: string;
  floor: number;
  bedrooms: number;
  bathrooms: number;
  areaSqm: number;
  price: number;
  status: ApartmentStatus;
  description: string;
  coverImageUrl: string;
  floorPlanUrl: string;
  isPublic: boolean;
};

export type UpsertApartmentInput = {
  apartmentNumber: string;
  buildingId: string;
  floor: number;
  bedrooms: number;
  bathrooms: number;
  areaSqm: number;
  price: number;
  status: ApartmentStatus;
  description?: string | undefined;
  coverImageUrl?: string | undefined;
  floorPlanUrl?: string | undefined;
  isPublic: boolean;
};
