import type { ApartmentStatus } from "@/features/apartments/types/admin-apartment.types";

export type AdminApartmentDetail = {
  id: string;
  apartmentNumber: string;
  projectName: string;
  buildingName: string;
  floor: number;
  bedrooms: number;
  bathrooms: number;
  areaSqm: number;
  price: number;
  status: ApartmentStatus;
  description: string;
  coverImageUrl: string;
  floorPlanUrl: string;
  amenities: string[];
  createdAt: string;
  updatedAt: string;
};
