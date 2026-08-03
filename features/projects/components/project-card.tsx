import Image from "next/image";
import Link from "next/link";
import { Building2, CalendarDays, MapPin } from "lucide-react";

import { ProjectStatusBadge } from "@/features/projects/components/project-status-badge";
import type { ProjectSummary } from "@/features/projects/types/project.types";
import { formatCurrency } from "@/utils/formatCurrency";
import { formatDate } from "@/utils/formatDate";

type ProjectCardProps = {
  project: ProjectSummary;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="relative h-52 w-full">
        {project.coverImage ? (
          <Image
            src={project.coverImage}
            alt={project.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-muted text-sm text-muted-foreground">
            No project image
          </div>
        )}
      </div>

      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xl font-medium leading-tight">{project.name}</h3>
          <ProjectStatusBadge status={project.status} />
        </div>

        <p className="line-clamp-3 text-sm text-muted-foreground">{project.description}</p>

        <div className="grid grid-cols-1 gap-2 text-sm text-muted-foreground sm:grid-cols-2">
          <p className="flex items-center gap-2">
            <MapPin className="size-4" />
            {project.location}
          </p>
          <p className="flex items-center gap-2">
            <CalendarDays className="size-4" />
            {formatDate(project.completionDate)}
          </p>
          <p className="flex items-center gap-2">
            <Building2 className="size-4" />
            {project.buildingCount} Buildings
          </p>
          <p>From {formatCurrency(project.startingPrice)}</p>
        </div>

        <p className="text-sm font-medium text-primary group-hover:underline">
          View project details
        </p>
      </div>
    </Link>
  );
}
