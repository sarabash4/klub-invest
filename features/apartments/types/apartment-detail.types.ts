import type { ApartmentStatus } from "@/features/apartments/types/apartment.types";

export type PublicApartmentDetail = {
  id: string;
  apartmentNumber: string;
  status: ApartmentStatus;
  floor: number;
  bedrooms: number;
  bathrooms: number;
  areaSqm: number;
  price: number;
  description: string;
  amenities: string[];
  coverImage: string;
  floorPlanUrl: string;
  createdAt: string;
  building: {
    id: string;
    name: string;
    slug: string;
    status: "planning" | "active" | "completed" | "on_hold";
    floors: number;
    description: string;
    coverImage: string;
    constructionProgress: number;
  };
  project: {
    id: string;
    name: string;
    slug: string;
    status: "planning" | "active" | "completed" | "on_hold";
    location: string;
    description: string;
    coverImage: string;
    completionDate: string | null;
    startingPrice: number | null;
  };
};
