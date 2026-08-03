"use client";

import { QueryErrorState } from "@/components/common/query-error-state";
import { ProjectsPageView } from "@/features/projects/components/projects-page-view";
import { usePublicProjects } from "@/features/projects/hooks/use-public-projects";

export function ProjectsPageContainer() {
  const { data, isLoading, error } = usePublicProjects();

  if (isLoading) {
    return (
      <main className="mx-auto w-full max-w-7xl space-y-6 px-6 py-12">
        <div className="h-8 w-56 animate-pulse rounded bg-muted" />
        <div className="grid gap-6 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-80 animate-pulse rounded-2xl bg-muted" />
          ))}
        </div>
      </main>
    );
  }

  if (error || !data) {
    return (
      <main className="mx-auto w-full max-w-7xl p-6">
        <QueryErrorState
          title="Unable to load projects."
          message={error instanceof Error ? error.message : undefined}
        />
      </main>
    );
  }

  return <ProjectsPageView projects={data} />;
}
