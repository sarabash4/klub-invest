import type { ApartmentStatus } from "@/features/apartments/types/apartment.types";
import { cn } from "@/lib/utils";

const STATUS_LABELS: Record<ApartmentStatus, string> = {
  available: "Available",
  reserved: "Reserved",
  sold: "Sold",
};

const STATUS_STYLES: Record<ApartmentStatus, string> = {
  available: "bg-emerald-100 text-emerald-800",
  reserved: "bg-amber-100 text-amber-900",
  sold: "bg-rose-100 text-rose-800",
};

type ApartmentStatusBadgeProps = {
  status: ApartmentStatus;
};

export function ApartmentStatusBadge({ status }: ApartmentStatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-1 text-xs font-medium tracking-wide",
        STATUS_STYLES[status],
      )}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}
