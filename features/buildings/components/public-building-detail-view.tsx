import Image from "next/image";
import Link from "next/link";

import { ApartmentStatusBadge } from "@/features/apartments/components/apartment-status-badge";
import type { PublicBuildingDetail } from "@/features/buildings/types/public-building-detail.types";
import { formatCurrency } from "@/utils/formatCurrency";

type PublicBuildingDetailViewProps = {
  building: PublicBuildingDetail;
};

function formatStatusLabel(value: string) {
  return value.replace("_", " ");
}

export function PublicBuildingDetailView({ building }: PublicBuildingDetailViewProps) {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-8 px-6 py-12">
      <section className="space-y-4">
        <div className="flex flex-wrap gap-3 text-xs font-medium uppercase tracking-[0.14em]">
          <Link href="/projects" className="text-primary hover:underline">
            Projects
          </Link>
          <span className="text-muted-foreground">/</span>
          <Link href={`/projects/${building.project.slug}`} className="text-primary hover:underline">
            {building.project.name}
          </Link>
          <span className="text-muted-foreground">/</span>
          <span className="text-foreground">{building.name}</span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-4xl font-medium tracking-tight text-balance">{building.name}</h1>
          <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium capitalize">
            {formatStatusLabel(building.status)}
          </span>
        </div>
        <p className="max-w-3xl text-muted-foreground">
          {building.description || "No building description available."}
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <article className="overflow-hidden rounded-2xl border bg-card shadow-sm">
          <div className="relative h-80 w-full">
            {building.coverImage ? (
              <Image
                src={building.coverImage}
                alt={building.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 65vw"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-muted text-sm text-muted-foreground">
                No building image
              </div>
            )}
          </div>
        </article>

        <article className="space-y-4 rounded-2xl border bg-card p-5 shadow-sm">
          <h2 className="text-lg font-medium tracking-tight">Building Facts</h2>
          <dl className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-muted-foreground">Project</dt>
              <dd className="mt-1 font-medium">{building.project.name}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Location</dt>
              <dd className="mt-1 font-medium">{building.project.location}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Floors</dt>
              <dd className="mt-1 font-medium">{building.floors}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Progress</dt>
              <dd className="mt-1 font-medium">{building.constructionProgress}%</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Apartments</dt>
              <dd className="mt-1 font-medium">{building.apartments.length}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Project Status</dt>
              <dd className="mt-1 font-medium capitalize">
                {formatStatusLabel(building.project.status)}
              </dd>
            </div>
          </dl>
        </article>
      </section>

      <section className="space-y-4 rounded-2xl border bg-card p-5 shadow-sm">
        <h2 className="text-lg font-medium tracking-tight">Apartments in this building</h2>
        {building.apartments.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {building.apartments.map((apartment) => (
              <Link
                key={apartment.id}
                href={`/apartments/${apartment.id}`}
                className="group space-y-3 rounded-xl border bg-background p-4 transition hover:-translate-y-0.5 hover:shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-medium">Apartment {apartment.apartmentNumber}</h3>
                  <ApartmentStatusBadge status={apartment.status} />
                </div>
                <p className="text-sm text-muted-foreground">
                  Floor {apartment.floor} • {apartment.bedrooms} bed • {apartment.bathrooms} bath
                </p>
                <p className="text-sm text-muted-foreground">{apartment.areaSqm} m2</p>
                <p className="text-base font-semibold text-primary">
                  {formatCurrency(apartment.price)}
                </p>
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-primary/85 group-hover:text-primary">
                  View apartment details
                </p>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No public apartments in this building yet.</p>
        )}
      </section>
    </main>
  );
}
