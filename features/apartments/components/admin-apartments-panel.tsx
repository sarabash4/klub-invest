"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";

import { FileDropUpload } from "@/components/common/file-drop-upload";
import { QueryErrorState } from "@/components/common/query-error-state";
import {
  apartmentFormSchema,
  type ApartmentFormValues,
} from "@/features/apartments/schemas/apartment-form-schema";
import { useAdminApartments } from "@/features/apartments/hooks/use-admin-apartments";
import type { AdminApartment } from "@/features/apartments/types/admin-apartment.types";
import { formatCurrency } from "@/utils/formatCurrency";

const STATUS_OPTIONS: Array<{ label: string; value: ApartmentFormValues["status"] }> = [
  { label: "Available", value: "available" },
  { label: "Reserved", value: "reserved" },
  { label: "Sold", value: "sold" },
];

function toFormValues(apartment?: AdminApartment, defaultBuildingId = ""): ApartmentFormValues {
  return {
    apartmentNumber: apartment?.apartmentNumber ?? "",
    buildingId: apartment?.buildingId ?? defaultBuildingId,
    floor: apartment?.floor ?? 0,
    bedrooms: apartment?.bedrooms ?? 1,
    bathrooms: apartment?.bathrooms ?? 1,
    areaSqm: apartment?.areaSqm ?? 0,
    price: apartment?.price ?? 0,
    status: apartment?.status ?? "available",
    description: apartment?.description ?? "",
    isPublic: apartment?.isPublic ?? true,
  };
}

export function AdminApartmentsPanel() {
  const { apartmentsQuery, buildingOptionsQuery, createMutation, updateMutation, deleteMutation } =
    useAdminApartments();
  const [editingApartment, setEditingApartment] = useState<AdminApartment | null>(null);
  const [coverImageUrl, setCoverImageUrl] = useState("");
  const [floorPlanUrl, setFloorPlanUrl] = useState("");

  const form = useForm<ApartmentFormValues>({
    resolver: zodResolver(apartmentFormSchema),
    defaultValues: toFormValues(undefined, ""),
  });

  const mutationError = [createMutation.error, updateMutation.error, deleteMutation.error].find(
    (error): error is Error => error instanceof Error,
  );

  const isSubmitting = createMutation.isPending || updateMutation.isPending;
  const isEditing = Boolean(editingApartment);

  const submitLabel = useMemo(() => {
    if (isSubmitting) {
      return "Saving...";
    }
    return isEditing ? "Update Apartment" : "Create Apartment";
  }, [isEditing, isSubmitting]);

  async function onSubmit(values: ApartmentFormValues) {
    const payload = { ...values, coverImageUrl, floorPlanUrl };

    if (isEditing && editingApartment) {
      await updateMutation.mutateAsync({ id: editingApartment.id, payload });
    } else {
      await createMutation.mutateAsync(payload);
    }

    setEditingApartment(null);
    setCoverImageUrl("");
    setFloorPlanUrl("");
    form.reset(toFormValues(undefined, buildingOptionsQuery.data?.[0]?.id ?? ""));
  }

  function onEdit(apartment: AdminApartment) {
    setEditingApartment(apartment);
    setCoverImageUrl(apartment.coverImageUrl);
    setFloorPlanUrl(apartment.floorPlanUrl);
    form.reset(toFormValues(apartment));
  }

  function onCancelEdit() {
    setEditingApartment(null);
    setCoverImageUrl("");
    setFloorPlanUrl("");
    form.reset(toFormValues(undefined, buildingOptionsQuery.data?.[0]?.id ?? ""));
  }

  async function onDelete(apartment: AdminApartment) {
    const confirmed = window.confirm(`Delete apartment "${apartment.apartmentNumber}"?`);
    if (!confirmed) {
      return;
    }
    await deleteMutation.mutateAsync(apartment.id);
  }

  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-3xl font-medium tracking-tight">Apartments Management</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage apartment inventory, pricing, and availability.
        </p>
      </header>

      {apartmentsQuery.error instanceof Error ? (
        <QueryErrorState title="Failed to load apartments." message={apartmentsQuery.error.message} />
      ) : null}
      {buildingOptionsQuery.error instanceof Error ? (
        <QueryErrorState
          title="Failed to load building options."
          message={buildingOptionsQuery.error.message}
        />
      ) : null}
      {mutationError ? <QueryErrorState title="Action failed." message={mutationError.message} /> : null}

      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid gap-4 rounded-2xl border bg-card p-5 md:grid-cols-2"
      >
        <label className="space-y-1.5 text-sm">
          <span className="font-medium">Apartment Number</span>
          <input
            className="h-10 w-full rounded-md border bg-background px-3"
            {...form.register("apartmentNumber")}
          />
          <p className="text-xs text-destructive">{form.formState.errors.apartmentNumber?.message}</p>
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="font-medium">Building</span>
          <select className="h-10 w-full rounded-md border bg-background px-3" {...form.register("buildingId")}>
            <option value="">Select building</option>
            {(buildingOptionsQuery.data ?? []).map((building) => (
              <option key={building.id} value={building.id}>
                {building.projectName} - {building.name}
              </option>
            ))}
          </select>
          <p className="text-xs text-destructive">{form.formState.errors.buildingId?.message}</p>
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="font-medium">Floor</span>
          <input type="number" className="h-10 w-full rounded-md border bg-background px-3" {...form.register("floor")} />
          <p className="text-xs text-destructive">{form.formState.errors.floor?.message}</p>
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="font-medium">Status</span>
          <select className="h-10 w-full rounded-md border bg-background px-3" {...form.register("status")}>
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="font-medium">Bedrooms</span>
          <input
            type="number"
            min={0}
            className="h-10 w-full rounded-md border bg-background px-3"
            {...form.register("bedrooms")}
          />
          <p className="text-xs text-destructive">{form.formState.errors.bedrooms?.message}</p>
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="font-medium">Bathrooms</span>
          <input
            type="number"
            min={0}
            step="0.5"
            className="h-10 w-full rounded-md border bg-background px-3"
            {...form.register("bathrooms")}
          />
          <p className="text-xs text-destructive">{form.formState.errors.bathrooms?.message}</p>
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="font-medium">Area (m2)</span>
          <input
            type="number"
            min={1}
            step="0.1"
            className="h-10 w-full rounded-md border bg-background px-3"
            {...form.register("areaSqm")}
          />
          <p className="text-xs text-destructive">{form.formState.errors.areaSqm?.message}</p>
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="font-medium">Price</span>
          <input
            type="number"
            min={0}
            className="h-10 w-full rounded-md border bg-background px-3"
            {...form.register("price")}
          />
          <p className="text-xs text-destructive">{form.formState.errors.price?.message}</p>
        </label>

        <div className="md:col-span-2">
          <FileDropUpload
            label="Upload Cover Image"
            bucket="apartment-media"
            folder="apartment-covers"
            onUploaded={setCoverImageUrl}
          />
          {coverImageUrl ? (
            <a
              href={coverImageUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex text-xs text-primary underline-offset-2 hover:underline"
            >
              Current uploaded cover image
            </a>
          ) : null}
        </div>

        <div className="md:col-span-2">
          <FileDropUpload
            label="Upload Floor Plan (Image or PDF)"
            bucket="apartment-media"
            folder="apartment-floor-plans"
            accept="image/*,.pdf"
            onUploaded={setFloorPlanUrl}
          />
          {floorPlanUrl ? (
            <a
              href={floorPlanUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex text-xs text-primary underline-offset-2 hover:underline"
            >
              Current uploaded floor plan
            </a>
          ) : null}
        </div>

        <label className="space-y-1.5 text-sm md:col-span-2">
          <span className="font-medium">Description</span>
          <textarea
            rows={3}
            className="w-full rounded-md border bg-background px-3 py-2"
            {...form.register("description")}
          />
        </label>

        <label className="inline-flex items-center gap-2 text-sm">
          <input type="checkbox" className="size-4" {...form.register("isPublic")} />
          Publicly visible
        </label>

        <div className="flex items-center gap-2 md:col-span-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
          >
            {submitLabel}
          </button>
          {isEditing ? (
            <button type="button" onClick={onCancelEdit} className="rounded-md border px-4 py-2 text-sm">
              Cancel edit
            </button>
          ) : null}
        </div>
      </form>

      <div className="overflow-hidden rounded-2xl border bg-card">
        <table className="w-full min-w-[860px] text-sm">
          <thead className="bg-muted/50 text-left">
            <tr>
              <th className="px-4 py-3 font-medium">Apartment</th>
              <th className="px-4 py-3 font-medium">Building</th>
              <th className="px-4 py-3 font-medium">Specs</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Price</th>
              <th className="px-4 py-3 font-medium">Images</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {apartmentsQuery.isLoading ? (
              <tr>
                <td colSpan={7} className="px-4 py-6 text-center text-muted-foreground">
                  Loading apartments...
                </td>
              </tr>
            ) : apartmentsQuery.data && apartmentsQuery.data.length > 0 ? (
              apartmentsQuery.data.map((apartment) => (
                <tr key={apartment.id} className="border-t">
                  <td className="px-4 py-3">
                    <p className="font-medium">{apartment.apartmentNumber}</p>
                    <p className="text-xs text-muted-foreground">Floor {apartment.floor}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p>{apartment.buildingName}</p>
                    <p className="text-xs text-muted-foreground">{apartment.projectName}</p>
                  </td>
                  <td className="px-4 py-3">
                    {apartment.bedrooms} bed / {apartment.bathrooms} bath / {apartment.areaSqm} m2
                  </td>
                  <td className="px-4 py-3">{apartment.status}</td>
                  <td className="px-4 py-3">{formatCurrency(apartment.price)}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-col gap-1">
                      {apartment.coverImageUrl ? (
                        <a
                          href={apartment.coverImageUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-primary underline-offset-2 hover:underline"
                        >
                          Cover
                        </a>
                      ) : null}
                      {apartment.floorPlanUrl ? (
                        <a
                          href={apartment.floorPlanUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-primary underline-offset-2 hover:underline"
                        >
                          Floor plan
                        </a>
                      ) : null}
                      {!apartment.coverImageUrl && !apartment.floorPlanUrl ? "-" : null}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <Link
                        href={`/admin/apartments/${apartment.id}`}
                        className="rounded-md border px-2.5 py-1 text-xs"
                      >
                        Details
                      </Link>
                      <button type="button" onClick={() => onEdit(apartment)} className="rounded-md border px-2.5 py-1 text-xs">
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(apartment)}
                        className="rounded-md border border-destructive/40 px-2.5 py-1 text-xs text-destructive"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="px-4 py-6 text-center text-muted-foreground">
                  No apartments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
