"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";

import { FileDropUpload } from "@/components/common/file-drop-upload";
import { QueryErrorState } from "@/components/common/query-error-state";
import {
  buildingFormSchema,
  type BuildingFormValues,
} from "@/features/buildings/schemas/building-form-schema";
import { useAdminBuildings } from "@/features/buildings/hooks/use-admin-buildings";
import type { AdminBuilding } from "@/features/buildings/types/building.types";
import { slugify } from "@/utils/slugify";

const STATUS_OPTIONS: Array<{ label: string; value: BuildingFormValues["status"] }> = [
  { label: "Planning", value: "planning" },
  { label: "Active", value: "active" },
  { label: "Completed", value: "completed" },
  { label: "On Hold", value: "on_hold" },
];

function toFormValues(building?: AdminBuilding, defaultProjectId = ""): BuildingFormValues {
  return {
    projectId: building?.projectId ?? defaultProjectId,
    name: building?.name ?? "",
    slug: building?.slug ?? "",
    floors: building?.floors ?? 1,
    description: building?.description ?? "",
    status: building?.status ?? "planning",
    constructionProgress: building?.constructionProgress ?? 0,
    isPublic: building?.isPublic ?? true,
    displayOrder: building?.displayOrder ?? 0,
  };
}

export function AdminBuildingsPanel() {
  const { buildingsQuery, projectOptionsQuery, createMutation, updateMutation, deleteMutation } =
    useAdminBuildings();
  const [editingBuilding, setEditingBuilding] = useState<AdminBuilding | null>(null);
  const [coverImageUrl, setCoverImageUrl] = useState("");

  const form = useForm<BuildingFormValues>({
    resolver: zodResolver(buildingFormSchema),
    defaultValues: toFormValues(undefined, ""),
  });

  const mutationError = [createMutation.error, updateMutation.error, deleteMutation.error].find(
    (error): error is Error => error instanceof Error,
  );

  const isSubmitting = createMutation.isPending || updateMutation.isPending;
  const isEditing = Boolean(editingBuilding);

  const submitLabel = useMemo(() => {
    if (isSubmitting) {
      return "Saving...";
    }
    return isEditing ? "Update Building" : "Create Building";
  }, [isEditing, isSubmitting]);

  async function onSubmit(values: BuildingFormValues) {
    const payload = { ...values, coverImageUrl };

    if (isEditing && editingBuilding) {
      await updateMutation.mutateAsync({ id: editingBuilding.id, payload });
    } else {
      await createMutation.mutateAsync(payload);
    }

    setEditingBuilding(null);
    setCoverImageUrl("");
    form.reset(toFormValues(undefined, projectOptionsQuery.data?.[0]?.id ?? ""));
  }

  function onEdit(building: AdminBuilding) {
    setEditingBuilding(building);
    setCoverImageUrl(building.coverImageUrl);
    form.reset(toFormValues(building));
  }

  function onCancelEdit() {
    setEditingBuilding(null);
    setCoverImageUrl("");
    form.reset(toFormValues(undefined, projectOptionsQuery.data?.[0]?.id ?? ""));
  }

  async function onDelete(building: AdminBuilding) {
    const confirmed = window.confirm(`Delete building "${building.name}"?`);
    if (!confirmed) {
      return;
    }
    await deleteMutation.mutateAsync(building.id);
  }

  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-3xl font-medium tracking-tight">Buildings Management</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage building records and assignment to projects.
        </p>
      </header>

      {buildingsQuery.error instanceof Error ? (
        <QueryErrorState title="Failed to load buildings." message={buildingsQuery.error.message} />
      ) : null}
      {projectOptionsQuery.error instanceof Error ? (
        <QueryErrorState
          title="Failed to load project options."
          message={projectOptionsQuery.error.message}
        />
      ) : null}
      {mutationError ? <QueryErrorState title="Action failed." message={mutationError.message} /> : null}

      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid gap-4 rounded-2xl border bg-card p-5 md:grid-cols-2"
      >
        <label className="space-y-1.5 text-sm">
          <span className="font-medium">Project</span>
          <select className="h-10 w-full rounded-md border bg-background px-3" {...form.register("projectId")}>
            <option value="">Select project</option>
            {(projectOptionsQuery.data ?? []).map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>
          <p className="text-xs text-destructive">{form.formState.errors.projectId?.message}</p>
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="font-medium">Building Name</span>
          <input
            className="h-10 w-full rounded-md border bg-background px-3"
            {...form.register("name", {
              onChange: (event) => {
                const nextName = event.target.value as string;
                const currentSlug = form.getValues("slug");
                if (!currentSlug || currentSlug === slugify(form.getValues("name"))) {
                  form.setValue("slug", slugify(nextName), { shouldValidate: true });
                }
              },
            })}
          />
          <p className="text-xs text-destructive">{form.formState.errors.name?.message}</p>
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="font-medium">Slug</span>
          <input className="h-10 w-full rounded-md border bg-background px-3" {...form.register("slug")} />
          <p className="text-xs text-destructive">{form.formState.errors.slug?.message}</p>
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="font-medium">Floors</span>
          <input
            type="number"
            min={1}
            className="h-10 w-full rounded-md border bg-background px-3"
            {...form.register("floors")}
          />
          <p className="text-xs text-destructive">{form.formState.errors.floors?.message}</p>
        </label>

        <div className="md:col-span-2">
          <FileDropUpload
            label="Upload Cover Image"
            bucket="project-media"
            folder="building-covers"
            onUploaded={setCoverImageUrl}
          />
          {coverImageUrl ? (
            <a
              href={coverImageUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex text-xs text-primary underline-offset-2 hover:underline"
            >
              Current uploaded image
            </a>
          ) : null}
        </div>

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
          <span className="font-medium">Construction Progress (%)</span>
          <input
            type="number"
            min={0}
            max={100}
            className="h-10 w-full rounded-md border bg-background px-3"
            {...form.register("constructionProgress")}
          />
          <p className="text-xs text-destructive">
            {form.formState.errors.constructionProgress?.message}
          </p>
        </label>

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

        <label className="space-y-1.5 text-sm">
          <span className="font-medium">Display Order</span>
          <input
            type="number"
            min={0}
            className="h-10 w-full rounded-md border bg-background px-3"
            {...form.register("displayOrder")}
          />
          <p className="text-xs text-destructive">{form.formState.errors.displayOrder?.message}</p>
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
        <table className="w-full min-w-[760px] text-sm">
          <thead className="bg-muted/50 text-left">
            <tr>
              <th className="px-4 py-3 font-medium">Building</th>
              <th className="px-4 py-3 font-medium">Project</th>
              <th className="px-4 py-3 font-medium">Floors</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Progress</th>
              <th className="px-4 py-3 font-medium">Image</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {buildingsQuery.isLoading ? (
              <tr>
                <td colSpan={7} className="px-4 py-6 text-center text-muted-foreground">
                  Loading buildings...
                </td>
              </tr>
            ) : buildingsQuery.data && buildingsQuery.data.length > 0 ? (
              buildingsQuery.data.map((building) => (
                <tr key={building.id} className="border-t">
                  <td className="px-4 py-3">
                    <p className="font-medium">{building.name}</p>
                    <p className="text-xs text-muted-foreground">{building.slug}</p>
                  </td>
                  <td className="px-4 py-3">{building.projectName}</td>
                  <td className="px-4 py-3">{building.floors}</td>
                  <td className="px-4 py-3">{building.status}</td>
                  <td className="px-4 py-3">{building.constructionProgress}%</td>
                  <td className="px-4 py-3">
                    {building.coverImageUrl ? (
                      <a
                        href={building.coverImageUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-primary underline-offset-2 hover:underline"
                      >
                        Open
                      </a>
                    ) : (
                      "-"
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button type="button" onClick={() => onEdit(building)} className="rounded-md border px-2.5 py-1 text-xs">
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(building)}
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
                  No buildings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
