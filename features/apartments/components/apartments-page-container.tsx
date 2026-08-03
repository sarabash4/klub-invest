"use client";

import { QueryErrorState } from "@/components/common/query-error-state";
import { ApartmentsPageView } from "@/features/apartments/components/apartments-page-view";
import { usePublicApartments } from "@/features/apartments/hooks/use-public-apartments";

export function ApartmentsPageContainer() {
  const { data, isLoading, error } = usePublicApartments();

  if (isLoading) {
    return (
      <main className="mx-auto w-full max-w-7xl space-y-6 px-6 py-12">
        <div className="h-8 w-56 animate-pulse rounded bg-muted" />
        <div className="h-16 animate-pulse rounded-2xl bg-muted" />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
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
          title="Unable to load apartments."
          message={error instanceof Error ? error.message : undefined}
        />
      </main>
    );
  }

  return <ApartmentsPageView apartments={data} />;
}
