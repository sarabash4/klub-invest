import Image from "next/image";
import Link from "next/link";

import { ApartmentStatusBadge } from "@/features/apartments/components/apartment-status-badge";
import type { PublicApartmentDetail } from "@/features/apartments/types/apartment-detail.types";
import { formatCurrency } from "@/utils/formatCurrency";
import { formatDate } from "@/utils/formatDate";

type ApartmentDetailViewProps = {
  apartment: PublicApartmentDetail;
};

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">{label}</dt>
      <dd className="mt-1 text-sm font-medium">{value}</dd>
    </div>
  );
}

export function ApartmentDetailView({ apartment }: ApartmentDetailViewProps) {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-8 px-6 py-12">
      <div className="space-y-4">
        <Link
          href="/apartments"
          className="inline-flex text-xs font-medium uppercase tracking-[0.14em] text-primary underline-offset-2 hover:underline"
        >
          Back to apartments
        </Link>
        <header className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-4xl font-medium tracking-tight text-balance">
              Apartment {apartment.apartmentNumber}
            </h1>
            <ApartmentStatusBadge status={apartment.status} />
          </div>
          <p className="text-muted-foreground">
            {apartment.project.name} - {apartment.building.name}
          </p>
        </header>
      </div>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <article className="overflow-hidden rounded-2xl border bg-card shadow-sm">
          <div className="relative h-80 w-full">
            {apartment.coverImage ? (
              <Image
                src={apartment.coverImage}
                alt={`Apartment ${apartment.apartmentNumber}`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 65vw"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-muted text-sm text-muted-foreground">
                No apartment image
              </div>
            )}
          </div>
        </article>

        <article className="rounded-2xl border bg-card p-5 shadow-sm">
          <h2 className="text-lg font-medium tracking-tight">Apartment Details</h2>
          <dl className="mt-4 grid grid-cols-2 gap-4">
            <DetailRow label="Price" value={formatCurrency(apartment.price)} />
            <DetailRow label="Area" value={`${apartment.areaSqm} m2`} />
            <DetailRow label="Floor" value={String(apartment.floor)} />
            <DetailRow label="Bedrooms" value={String(apartment.bedrooms)} />
            <DetailRow label="Bathrooms" value={String(apartment.bathrooms)} />
            <DetailRow label="Published" value={formatDate(apartment.createdAt)} />
          </dl>

          {apartment.floorPlanUrl ? (
            <a
              href={apartment.floorPlanUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex text-sm font-medium text-primary underline-offset-2 hover:underline"
            >
              Open floor plan
            </a>
          ) : null}
        </article>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <article className="space-y-4 rounded-2xl border bg-card p-5 shadow-sm">
          <h2 className="text-lg font-medium tracking-tight">Building Details</h2>
          <dl className="grid grid-cols-2 gap-4">
            <DetailRow label="Name" value={apartment.building.name} />
            <DetailRow label="Status" value={apartment.building.status} />
            <DetailRow label="Floors" value={String(apartment.building.floors)} />
            <DetailRow
              label="Progress"
              value={`${apartment.building.constructionProgress}%`}
            />
          </dl>
          <Link
            href={`/buildings/${apartment.building.slug}`}
            className="inline-flex text-sm font-medium text-primary underline-offset-2 hover:underline"
          >
            Open building details
          </Link>
          <p className="text-sm text-muted-foreground">
            {apartment.building.description || "No building description available."}
          </p>
        </article>

        <article className="space-y-4 rounded-2xl border bg-card p-5 shadow-sm">
          <h2 className="text-lg font-medium tracking-tight">Project Details</h2>
          <dl className="grid grid-cols-2 gap-4">
            <DetailRow label="Name" value={apartment.project.name} />
            <DetailRow label="Status" value={apartment.project.status} />
            <DetailRow label="Location" value={apartment.project.location} />
            <DetailRow
              label="Starting Price"
              value={
                apartment.project.startingPrice
                  ? formatCurrency(apartment.project.startingPrice)
                  : "N/A"
              }
            />
          </dl>
          <Link
            href={`/projects/${apartment.project.slug}`}
            className="inline-flex text-sm font-medium text-primary underline-offset-2 hover:underline"
          >
            Open project details
          </Link>
          <p className="text-sm text-muted-foreground">
            {apartment.project.description || "No project description available."}
          </p>
        </article>
      </section>

      <section className="space-y-3 rounded-2xl border bg-card p-5 shadow-sm">
        <h2 className="text-lg font-medium tracking-tight">Amenities</h2>
        {apartment.amenities.length > 0 ? (
          <ul className="grid gap-2 text-sm text-foreground/90 sm:grid-cols-2 lg:grid-cols-3">
            {apartment.amenities.map((amenity) => (
              <li key={amenity} className="rounded-md border bg-muted/20 px-3 py-2">
                {amenity}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">No amenities listed.</p>
        )}
      </section>

      <section className="space-y-3 rounded-2xl border bg-card p-5 shadow-sm">
        <h2 className="text-lg font-medium tracking-tight">Description</h2>
        <p className="text-sm leading-7 text-foreground/90">
          {apartment.description || "No apartment description available."}
        </p>
      </section>
    </main>
  );
}
