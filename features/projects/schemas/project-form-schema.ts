import { z } from "zod";

export const projectFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  slug: z.string().min(2, "Slug is required."),
  description: z.string().optional(),
  location: z.string().min(2, "Location is required."),
  status: z.enum(["planning", "active", "completed", "on_hold"]),
  startingPrice: z.coerce.number().min(0, "Price must be positive."),
  completionDate: z.string().min(1, "Completion date is required."),
  isPublic: z.boolean(),
  displayOrder: z.coerce.number().min(0, "Display order must be non-negative."),
});

export type ProjectFormValues = z.infer<typeof projectFormSchema>;
