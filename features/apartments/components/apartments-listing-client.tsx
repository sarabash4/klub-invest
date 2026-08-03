"use client";

import { useMemo, useState } from "react";

import { ApartmentCard } from "@/features/apartments/components/apartment-card";
import type { ApartmentStatus, ApartmentSummary } from "@/features/apartments/types/apartment.types";

type ApartmentsListingClientProps = {
  apartments: ApartmentSummary[];
};

type SortOption = "newest" | "price_asc" | "price_desc" | "area_desc";

function sortApartments(items: ApartmentSummary[], sort: SortOption) {
  const sorted = [...items];

  if (sort === "price_asc") {
    return sorted.sort((a, b) => a.price - b.price);
  }

  if (sort === "price_desc") {
    return sorted.sort((a, b) => b.price - a.price);
  }

  if (sort === "area_desc") {
    return sorted.sort((a, b) => b.areaSqm - a.areaSqm);
  }

  return sorted.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
}

export function ApartmentsListingClient({ apartments }: ApartmentsListingClientProps) {
  const [status, setStatus] = useState<ApartmentStatus | "all">("all");
  const [bedrooms, setBedrooms] = useState<number | "all">("all");
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  const filteredApartments = useMemo(() => {
    const filtered = apartments.filter((item) => {
      const statusMatch = status === "all" || item.status === status;
      const bedroomMatch = bedrooms === "all" || item.bedrooms === bedrooms;

      return statusMatch && bedroomMatch;
    });

    return sortApartments(filtered, sortBy);
  }, [apartments, bedrooms, sortBy, status]);

  return (
    <section className="space-y-8">
      <div className="grid gap-4 rounded-2xl border bg-card p-4 md:grid-cols-3">
        <label className="space-y-1.5 text-sm">
          <span className="font-medium">Availability</span>
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value as ApartmentStatus | "all")}
            className="h-10 w-full rounded-md border bg-background px-3"
          >
            <option value="all">All</option>
            <option value="available">Available</option>
            <option value="reserved">Reserved</option>
            <option value="sold">Sold</option>
          </select>
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="font-medium">Bedrooms</span>
          <select
            value={String(bedrooms)}
            onChange={(event) =>
              setBedrooms(event.target.value === "all" ? "all" : Number(event.target.value))
            }
            className="h-10 w-full rounded-md border bg-background px-3"
          >
            <option value="all">All</option>
            <option value="1">1 Bedroom</option>
            <option value="2">2 Bedrooms</option>
            <option value="3">3 Bedrooms</option>
            <option value="4">4 Bedrooms</option>
          </select>
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="font-medium">Sort By</span>
          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value as SortOption)}
            className="h-10 w-full rounded-md border bg-background px-3"
          >
            <option value="newest">Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="area_desc">Largest Area</option>
          </select>
        </label>
      </div>

      {filteredApartments.length === 0 ? (
        <div className="rounded-2xl border border-dashed p-10 text-center text-sm text-muted-foreground">
          No apartments match your filters.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredApartments.map((apartment) => (
            <ApartmentCard key={apartment.id} apartment={apartment} />
          ))}
        </div>
      )}
    </section>
  );
}
