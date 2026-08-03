import { z } from "zod";

export const emailSchema = z.string().email("Please provide a valid email address.");
export const phoneSchema = z
  .string()
  .min(7, "Phone number is too short.")
  .max(20, "Phone number is too long.");
