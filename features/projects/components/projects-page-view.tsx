import type { ProjectSummary } from "@/features/projects/types/project.types";
import { ProjectCard } from "@/features/projects/components/project-card";

type ProjectsPageViewProps = {
  projects: ProjectSummary[];
};

export function ProjectsPageView({ projects }: ProjectsPageViewProps) {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-10 px-6 py-12">
      <section className="space-y-3">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Projects</p>
        <h1 className="text-4xl font-medium tracking-tight text-balance">
          Explore our construction portfolio
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          Discover active, planned, and completed developments designed for modern living
          in Prishtina.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </section>
    </main>
  );
}
