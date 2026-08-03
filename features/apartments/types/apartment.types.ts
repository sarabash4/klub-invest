export type ApartmentStatus = "available" | "reserved" | "sold";

export type ApartmentSummary = {
  id: string;
  projectName: string;
  buildingName: string;
  apartmentNumber: string;
  floor: number;
  bedrooms: number;
  bathrooms: number;
  areaSqm: number;
  price: number;
  status: ApartmentStatus;
  coverImage: string;
  createdAt: string;
};

export type ApartmentFilters = {
  status?: ApartmentStatus | "all";
  bedrooms?: number | "all";
  minPrice?: number;
  maxPrice?: number;
  sortBy?: "newest" | "price_asc" | "price_desc" | "area_desc";
};
