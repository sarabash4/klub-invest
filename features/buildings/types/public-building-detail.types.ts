import type { ApartmentStatus } from "@/features/apartments/types/apartment.types";
import type { BuildingStatus } from "@/features/buildings/types/building.types";

export type PublicBuildingApartmentSummary = {
  id: string;
  apartmentNumber: string;
  floor: number;
  bedrooms: number;
  bathrooms: number;
  areaSqm: number;
  price: number;
  status: ApartmentStatus;
  coverImage: string;
};

export type PublicBuildingDetail = {
  id: string;
  name: string;
  slug: string;
  status: BuildingStatus;
  floors: number;
  description: string;
  coverImage: string;
  constructionProgress: number;
  apartments: PublicBuildingApartmentSummary[];
  project: {
    id: string;
    name: string;
    slug: string;
    status: "planning" | "active" | "completed" | "on_hold";
    location: string;
  };
};
