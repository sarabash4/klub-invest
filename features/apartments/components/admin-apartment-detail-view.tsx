import Image from "next/image";

import type { AdminApartmentDetail } from "@/features/apartments/types/admin-apartment-detail.types";
import { formatCurrency } from "@/utils/formatCurrency";
import { formatDate } from "@/utils/formatDate";

type AdminApartmentDetailViewProps = {
  apartment: AdminApartmentDetail;
};

export function AdminApartmentDetailView({ apartment }: AdminApartmentDetailViewProps) {
  return (
    <section className="space-y-6">
      <header className="rounded-2xl border bg-card p-6 shadow-sm">
        <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Apartment</p>
        <h1 className="mt-1 text-3xl font-medium tracking-tight">{apartment.apartmentNumber}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {apartment.projectName} - {apartment.buildingName}
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <article className="overflow-hidden rounded-2xl border bg-card shadow-sm">
          <div className="relative h-72 w-full">
            {apartment.coverImageUrl ? (
              <Image
                src={apartment.coverImageUrl}
                alt={`Apartment ${apartment.apartmentNumber}`}
                fill
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-muted text-sm text-muted-foreground">
                No cover image
              </div>
            )}
          </div>
        </article>

        <article className="space-y-4 rounded-2xl border bg-card p-6 shadow-sm">
          <h2 className="text-xl font-medium">Details</h2>
          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <dt className="text-muted-foreground">Status</dt>
              <dd className="font-medium">{apartment.status}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Price</dt>
              <dd className="font-medium">{formatCurrency(apartment.price)}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Floor</dt>
              <dd className="font-medium">{apartment.floor}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Area</dt>
              <dd className="font-medium">{apartment.areaSqm} m2</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Bedrooms</dt>
              <dd className="font-medium">{apartment.bedrooms}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Bathrooms</dt>
              <dd className="font-medium">{apartment.bathrooms}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Created</dt>
              <dd className="font-medium">{formatDate(apartment.createdAt)}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Updated</dt>
              <dd className="font-medium">{formatDate(apartment.updatedAt)}</dd>
            </div>
          </dl>

          {apartment.floorPlanUrl ? (
            <a
              href={apartment.floorPlanUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex text-sm font-medium text-primary underline-offset-2 hover:underline"
            >
              Open floor plan
            </a>
          ) : (
            <p className="text-sm text-muted-foreground">No floor plan URL available.</p>
          )}
        </article>
      </div>

      <article className="space-y-3 rounded-2xl border bg-card p-6 shadow-sm">
        <h2 className="text-xl font-medium">Description</h2>
        <p className="text-sm leading-7 text-foreground/90">
          {apartment.description || "No description provided."}
        </p>
      </article>

      <article className="space-y-3 rounded-2xl border bg-card p-6 shadow-sm">
        <h2 className="text-xl font-medium">Amenities</h2>
        {apartment.amenities.length > 0 ? (
          <ul className="grid gap-2 text-sm text-foreground/90 md:grid-cols-2">
            {apartment.amenities.map((amenity) => (
              <li key={amenity} className="rounded-md border bg-muted/30 px-3 py-2">
                {amenity}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">No amenities listed.</p>
        )}
      </article>
    </section>
  );
}
