import { z } from "zod";

export const addressSchema = z.object({
  id: z.string().optional(),
  type: z.enum(["home", "work", "other"]).default("home"),
  street: z.string().max(200).optional().or(z.literal("")),
  city: z.string().max(100).optional().or(z.literal("")),
  state: z.string().max(100).optional().or(z.literal("")),
  zip: z.string().max(20).optional().or(z.literal("")),
  country: z.string().max(100).optional().or(z.literal("")),
});

export const contactSchema = z.object({
  firstName: z.string().min(1, "First name is required").max(100),
  lastName: z.string().max(100).optional().or(z.literal("")),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  phone: z.string().max(30).optional().or(z.literal("")),
  company: z.string().max(150).optional().or(z.literal("")),
  jobTitle: z.string().max(150).optional().or(z.literal("")),
  notes: z.string().optional().or(z.literal("")),
  photo: z.string().optional().or(z.literal("")),
  tagIds: z.array(z.string().uuid()).default([]),
  addresses: z.array(addressSchema).default([]),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type AddressInput = z.infer<typeof addressSchema>;
