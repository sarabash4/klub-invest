import { z } from "zod";

export const apartmentFormSchema = z.object({
  apartmentNumber: z.string().min(1, "Apartment number is required."),
  buildingId: z.string().uuid("Building selection is required."),
  floor: z.coerce.number().int().min(0, "Floor cannot be negative."),
  bedrooms: z.coerce.number().int().min(0, "Bedrooms cannot be negative."),
  bathrooms: z.coerce.number().min(0, "Bathrooms cannot be negative."),
  areaSqm: z.coerce.number().positive("Area must be greater than zero."),
  price: z.coerce.number().min(0, "Price must be non-negative."),
  status: z.enum(["available", "reserved", "sold"]),
  description: z.string().optional(),
  isPublic: z.boolean(),
});

export type ApartmentFormValues = z.infer<typeof apartmentFormSchema>;
