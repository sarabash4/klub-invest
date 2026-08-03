"use client";

import { QueryErrorState } from "@/components/common/query-error-state";
import { PublicBuildingDetailView } from "@/features/buildings/components/public-building-detail-view";
import { usePublicBuildingDetail } from "@/features/buildings/hooks/use-public-building-detail";

type PublicBuildingDetailContainerProps = {
  slug: string;
};

export function PublicBuildingDetailContainer({ slug }: PublicBuildingDetailContainerProps) {
  const { data, isLoading, error } = usePublicBuildingDetail(slug);

  if (isLoading) {
    return (
      <main className="mx-auto w-full max-w-7xl space-y-6 px-6 py-12">
        <div className="h-8 w-64 animate-pulse rounded bg-muted" />
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="h-80 animate-pulse rounded-2xl bg-muted" />
          <div className="h-80 animate-pulse rounded-2xl bg-muted" />
        </div>
        <div className="h-72 animate-pulse rounded-2xl bg-muted" />
      </main>
    );
  }

  if (error) {
    return (
      <main className="mx-auto w-full max-w-7xl px-6 py-12">
        <QueryErrorState
          title="Unable to load building details."
          message={error instanceof Error ? error.message : undefined}
        />
      </main>
    );
  }

  if (!data) {
    return (
      <main className="mx-auto w-full max-w-7xl px-6 py-12">
        <QueryErrorState
          title="Building not found."
          message="This building does not exist or is no longer publicly available."
        />
      </main>
    );
  }

  return <PublicBuildingDetailView building={data} />;
}
