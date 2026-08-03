import type { ApartmentSummary } from "@/features/apartments/types/apartment.types";
import { ApartmentsListingClient } from "@/features/apartments/components/apartments-listing-client";

type ApartmentsPageViewProps = {
  apartments: ApartmentSummary[];
};

export function ApartmentsPageView({ apartments }: ApartmentsPageViewProps) {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-10 px-6 py-12">
      <section className="space-y-3">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Apartments</p>
        <h1 className="text-4xl font-medium tracking-tight text-balance">
          Browse available units
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          Explore live listings from our database with filters for availability, bedroom
          count, and sorting.
        </p>
      </section>

      <ApartmentsListingClient apartments={apartments} />
    </main>
  );
}
