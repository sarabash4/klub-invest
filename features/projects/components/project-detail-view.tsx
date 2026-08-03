import Image from "next/image";
import Link from "next/link";
import { Building2, Layers2, MapPin } from "lucide-react";

import { ProjectStatusBadge } from "@/features/projects/components/project-status-badge";
import type { PublicProjectDetail } from "@/features/projects/types/project-detail.types";
import { formatCurrency } from "@/utils/formatCurrency";
import { formatDate } from "@/utils/formatDate";

type ProjectDetailViewProps = {
  project: PublicProjectDetail;
};

function formatStatusLabel(value: string) {
  return value.replace("_", " ");
}

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-8 px-6 py-12">
      <section className="space-y-4">
        <Link
          href="/projects"
          className="inline-flex text-xs font-medium uppercase tracking-[0.14em] text-primary underline-offset-2 hover:underline"
        >
          Back to projects
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-4xl font-medium tracking-tight text-balance">{project.name}</h1>
          <ProjectStatusBadge status={project.status} />
        </div>
        <p className="max-w-3xl text-muted-foreground">
          {project.description || "No project description available."}
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <article className="overflow-hidden rounded-2xl border bg-card shadow-sm">
          <div className="relative h-80 w-full">
            {project.coverImage ? (
              <Image
                src={project.coverImage}
                alt={project.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 65vw"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-muted text-sm text-muted-foreground">
                No project image
              </div>
            )}
          </div>
        </article>

        <article className="space-y-4 rounded-2xl border bg-card p-5 shadow-sm">
          <h2 className="text-lg font-medium tracking-tight">Project Facts</h2>
          <dl className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-muted-foreground">Location</dt>
              <dd className="mt-1 font-medium">{project.location}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Completion</dt>
              <dd className="mt-1 font-medium">
                {project.completionDate ? formatDate(project.completionDate) : "TBD"}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Starting Price</dt>
              <dd className="mt-1 font-medium">
                {project.startingPrice ? formatCurrency(project.startingPrice) : "N/A"}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Buildings</dt>
              <dd className="mt-1 font-medium">{project.buildingCount}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Apartments</dt>
              <dd className="mt-1 font-medium">{project.apartmentCount}</dd>
            </div>
          </dl>
        </article>
      </section>

      <section className="space-y-4 rounded-2xl border bg-card p-5 shadow-sm">
        <h2 className="text-lg font-medium tracking-tight">Buildings in this project</h2>
        {project.buildings.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {project.buildings.map((building) => (
              <Link
                key={building.id}
                href={`/buildings/${building.slug}`}
                className="group rounded-xl border bg-background p-4 transition hover:-translate-y-0.5 hover:shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-medium">{building.name}</h3>
                  <span className="rounded-full bg-muted px-2 py-0.5 text-xs capitalize">
                    {formatStatusLabel(building.status)}
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                  <p className="flex items-center gap-1.5">
                    <Layers2 className="size-4" />
                    {building.floors} floors
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Building2 className="size-4" />
                    {building.apartmentCount} units
                  </p>
                  <p>{building.availableApartmentCount} available</p>
                  <p>{building.constructionProgress}% progress</p>
                </div>
                <p className="mt-3 text-xs font-medium uppercase tracking-[0.12em] text-primary/85 group-hover:text-primary">
                  View building details
                </p>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No public buildings are listed yet.</p>
        )}
      </section>

      <section className="space-y-3 rounded-2xl border bg-card p-5 shadow-sm">
        <h2 className="text-lg font-medium tracking-tight">Amenities</h2>
        {project.amenities.length > 0 ? (
          <ul className="grid gap-2 text-sm text-foreground/90 sm:grid-cols-2 lg:grid-cols-3">
            {project.amenities.map((amenity) => (
              <li key={amenity} className="rounded-md border bg-muted/20 px-3 py-2">
                {amenity}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">No amenities listed.</p>
        )}
      </section>

      <section className="rounded-2xl border bg-card p-5 shadow-sm">
        <Link
          href="/apartments"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          <MapPin className="size-4" />
          Browse apartments in all projects
        </Link>
      </section>
    </main>
  );
}
