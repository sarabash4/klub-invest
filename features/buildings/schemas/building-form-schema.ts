import { z } from "zod";

export const buildingFormSchema = z.object({
  projectId: z.string().uuid("Project selection is required."),
  name: z.string().min(2, "Building name is required."),
  slug: z.string().min(2, "Slug is required."),
  floors: z.coerce.number().int().min(1, "Floors must be at least 1."),
  description: z.string().optional(),
  status: z.enum(["planning", "active", "completed", "on_hold"]),
  constructionProgress: z.coerce
    .number()
    .int()
    .min(0, "Progress cannot be negative.")
    .max(100, "Progress cannot exceed 100."),
  isPublic: z.boolean(),
  displayOrder: z.coerce.number().min(0, "Display order must be non-negative."),
});

export type BuildingFormValues = z.infer<typeof buildingFormSchema>;
