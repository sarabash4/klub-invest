import Image from "next/image";
import Link from "next/link";
import { Bath, BedDouble, Building2, Expand, Layers2 } from "lucide-react";

import { ApartmentStatusBadge } from "@/features/apartments/components/apartment-status-badge";
import type { ApartmentSummary } from "@/features/apartments/types/apartment.types";
import { formatCurrency } from "@/utils/formatCurrency";

type ApartmentCardProps = {
  apartment: ApartmentSummary;
};

export function ApartmentCard({ apartment }: ApartmentCardProps) {
  return (
    <Link
      href={`/apartments/${apartment.id}`}
      className="group block overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="relative h-48 w-full">
        {apartment.coverImage ? (
          <Image
            src={apartment.coverImage}
            alt={`Apartment ${apartment.apartmentNumber}`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-muted text-sm text-muted-foreground">
            No apartment image
          </div>
        )}
      </div>

      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xl font-medium tracking-tight">Apartment {apartment.apartmentNumber}</h3>
          <ApartmentStatusBadge status={apartment.status} />
        </div>

        <p className="text-sm text-muted-foreground">
          {apartment.projectName} - {apartment.buildingName}
        </p>

        <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
          <p className="flex items-center gap-2">
            <BedDouble className="size-4" />
            {apartment.bedrooms} Bedrooms
          </p>
          <p className="flex items-center gap-2">
            <Bath className="size-4" />
            {apartment.bathrooms} Bathrooms
          </p>
          <p className="flex items-center gap-2">
            <Expand className="size-4" />
            {apartment.areaSqm} m2
          </p>
          <p className="flex items-center gap-2">
            <Layers2 className="size-4" />
            Floor {apartment.floor}
          </p>
        </div>

        <div className="flex items-center justify-between border-t pt-4">
          <p className="text-lg font-semibold text-primary">{formatCurrency(apartment.price)}</p>
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <Building2 className="size-3.5" />
            {apartment.buildingName}
          </p>
        </div>
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-primary/85 group-hover:text-primary">
          View details
        </p>
      </div>
    </Link>
  );
}
