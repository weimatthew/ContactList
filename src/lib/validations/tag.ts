import { z } from "zod";

export const tagSchema = z.object({
  name: z.string().min(1, "Name is required").max(50),
  color: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/, "Must be a valid hex color"),
});

export type TagInput = z.infer<typeof tagSchema>;
