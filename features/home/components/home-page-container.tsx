"use client";

import { QueryErrorState } from "@/components/common/query-error-state";
import { HomePageView } from "@/features/home/components/home-page-view";
import { useHomePageData } from "@/features/home/hooks/use-home-page-data";

export function HomePageContainer() {
  const { data, isLoading, error } = useHomePageData();

  if (isLoading) {
    return (
      <main className="space-y-8 p-6">
        <div className="h-72 animate-pulse rounded-2xl bg-muted" />
        <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-4 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-24 animate-pulse rounded-2xl bg-muted" />
          ))}
        </div>
      </main>
    );
  }

  if (error || !data) {
    return (
      <main className="mx-auto w-full max-w-7xl p-6">
        <QueryErrorState
          title="Unable to load homepage data."
          message={error instanceof Error ? error.message : undefined}
        />
      </main>
    );
  }

  return <HomePageView data={data} />;
}
