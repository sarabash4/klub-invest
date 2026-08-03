"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";

import { FileDropUpload } from "@/components/common/file-drop-upload";
import { QueryErrorState } from "@/components/common/query-error-state";
import {
  projectFormSchema,
  type ProjectFormValues,
} from "@/features/projects/schemas/project-form-schema";
import { useAdminProjects } from "@/features/projects/hooks/use-admin-projects";
import type { AdminProject } from "@/features/projects/types/admin-project.types";
import { formatCurrency } from "@/utils/formatCurrency";
import { slugify } from "@/utils/slugify";

const PROJECT_STATUS_OPTIONS: Array<{ label: string; value: ProjectFormValues["status"] }> = [
  { label: "Planning", value: "planning" },
  { label: "Active", value: "active" },
  { label: "Completed", value: "completed" },
  { label: "On Hold", value: "on_hold" },
];

function toFormValues(project?: AdminProject): ProjectFormValues {
  return {
    name: project?.name ?? "",
    slug: project?.slug ?? "",
    description: project?.description ?? "",
    location: project?.location ?? "",
    status: project?.status ?? "planning",
    startingPrice: project?.startingPrice ?? 0,
    completionDate: project?.completionDate ?? new Date().toISOString().slice(0, 10),
    isPublic: project?.isPublic ?? true,
    displayOrder: project?.displayOrder ?? 0,
  };
}

export function AdminProjectsPanel() {
  const { projectsQuery, createMutation, updateMutation, deleteMutation } = useAdminProjects();
  const [editingProject, setEditingProject] = useState<AdminProject | null>(null);
  const [coverImageUrl, setCoverImageUrl] = useState("");
  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: toFormValues(),
  });

  const queryError = projectsQuery.error instanceof Error ? projectsQuery.error.message : null;
  const mutationError = [createMutation.error, updateMutation.error, deleteMutation.error].find(
    (error): error is Error => error instanceof Error,
  );

  const isSubmitting = createMutation.isPending || updateMutation.isPending;
  const isEditing = Boolean(editingProject);

  const submitLabel = useMemo(() => {
    if (isSubmitting) {
      return "Saving...";
    }
    return isEditing ? "Update Project" : "Create Project";
  }, [isEditing, isSubmitting]);

  async function onSubmit(values: ProjectFormValues) {
    const payload = { ...values, coverImageUrl };

    if (isEditing && editingProject) {
      await updateMutation.mutateAsync({ id: editingProject.id, payload });
    } else {
      await createMutation.mutateAsync(payload);
    }

    setEditingProject(null);
    setCoverImageUrl("");
    form.reset(toFormValues());
  }

  function handleEdit(project: AdminProject) {
    setEditingProject(project);
    setCoverImageUrl(project.coverImageUrl);
    form.reset(toFormValues(project));
  }

  function handleCancelEdit() {
    setEditingProject(null);
    setCoverImageUrl("");
    form.reset(toFormValues());
  }

  async function handleDelete(project: AdminProject) {
    const confirmed = window.confirm(`Delete project "${project.name}"?`);
    if (!confirmed) {
      return;
    }

    await deleteMutation.mutateAsync(project.id);
  }

  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-3xl font-medium tracking-tight">Projects Management</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Create, update, and remove project records used across public and admin views.
        </p>
      </header>

      {queryError ? <QueryErrorState title="Failed to load projects." message={queryError} /> : null}
      {mutationError ? (
        <QueryErrorState title="Action failed." message={mutationError.message} />
      ) : null}

      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid gap-4 rounded-2xl border bg-card p-5 md:grid-cols-2"
      >
        <label className="space-y-1.5 text-sm">
          <span className="font-medium">Project Name</span>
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
          <span className="font-medium">Location</span>
          <input
            className="h-10 w-full rounded-md border bg-background px-3"
            {...form.register("location")}
          />
          <p className="text-xs text-destructive">{form.formState.errors.location?.message}</p>
        </label>

        <div className="md:col-span-2">
          <FileDropUpload
            label="Upload Cover Image"
            bucket="project-media"
            folder="project-covers"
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
            {PROJECT_STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="font-medium">Starting Price</span>
          <input
            type="number"
            min={0}
            className="h-10 w-full rounded-md border bg-background px-3"
            {...form.register("startingPrice")}
          />
          <p className="text-xs text-destructive">{form.formState.errors.startingPrice?.message}</p>
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="font-medium">Completion Date</span>
          <input
            type="date"
            className="h-10 w-full rounded-md border bg-background px-3"
            {...form.register("completionDate")}
          />
          <p className="text-xs text-destructive">{form.formState.errors.completionDate?.message}</p>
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
            <button
              type="button"
              onClick={handleCancelEdit}
              className="rounded-md border px-4 py-2 text-sm"
            >
              Cancel edit
            </button>
          ) : null}
        </div>
      </form>

      <div className="overflow-hidden rounded-2xl border bg-card">
        <table className="w-full min-w-[700px] text-sm">
          <thead className="bg-muted/50 text-left">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Location</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Price</th>
              <th className="px-4 py-3 font-medium">Image</th>
              <th className="px-4 py-3 font-medium">Public</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {projectsQuery.isLoading ? (
              <tr>
                <td colSpan={7} className="px-4 py-6 text-center text-muted-foreground">
                  Loading projects...
                </td>
              </tr>
            ) : projectsQuery.data && projectsQuery.data.length > 0 ? (
              projectsQuery.data.map((project) => (
                <tr key={project.id} className="border-t">
                  <td className="px-4 py-3">
                    <p className="font-medium">{project.name}</p>
                    <p className="text-xs text-muted-foreground">{project.slug}</p>
                  </td>
                  <td className="px-4 py-3">{project.location}</td>
                  <td className="px-4 py-3">{project.status}</td>
                  <td className="px-4 py-3">{formatCurrency(project.startingPrice)}</td>
                  <td className="px-4 py-3">
                    {project.coverImageUrl ? (
                      <a
                        href={project.coverImageUrl}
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
                  <td className="px-4 py-3">{project.isPublic ? "Yes" : "No"}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(project)}
                        className="rounded-md border px-2.5 py-1 text-xs"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(project)}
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
                  No projects found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
