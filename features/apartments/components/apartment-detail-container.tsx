"use client";

import { QueryErrorState } from "@/components/common/query-error-state";
import { ApartmentDetailView } from "@/features/apartments/components/apartment-detail-view";
import { usePublicApartmentDetail } from "@/features/apartments/hooks/use-public-apartment-detail";

type ApartmentDetailContainerProps = {
  apartmentId: string;
};

export function ApartmentDetailContainer({ apartmentId }: ApartmentDetailContainerProps) {
  const { data, isLoading, error } = usePublicApartmentDetail(apartmentId);

  if (isLoading) {
    return (
      <main className="mx-auto w-full max-w-7xl space-y-6 px-6 py-12">
        <div className="h-8 w-52 animate-pulse rounded bg-muted" />
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="h-80 animate-pulse rounded-2xl bg-muted" />
          <div className="h-80 animate-pulse rounded-2xl bg-muted" />
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="h-56 animate-pulse rounded-2xl bg-muted" />
          <div className="h-56 animate-pulse rounded-2xl bg-muted" />
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="mx-auto w-full max-w-7xl px-6 py-12">
        <QueryErrorState
          title="Unable to load apartment details."
          message={error instanceof Error ? error.message : undefined}
        />
      </main>
    );
  }

  if (!data) {
    return (
      <main className="mx-auto w-full max-w-7xl px-6 py-12">
        <QueryErrorState
          title="Apartment not found."
          message="This listing does not exist or is no longer publicly available."
        />
      </main>
    );
  }

  return <ApartmentDetailView apartment={data} />;
}
