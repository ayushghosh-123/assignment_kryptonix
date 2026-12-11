import { z } from 'zod';

const addressSchema = z.object({
  fullName: z.string().trim().min(2),
  phone: z.string().trim().min(6),
  street: z.string().trim().min(3),
  city: z.string().trim().min(2),
  state: z.string().trim().min(2),
  postalCode: z.string().trim().min(3),
  country: z.string().trim().default('India'),
  isDefault: z.boolean().optional(),
});

const updateProfileSchema = z.object({
  name: z.string().trim().min(2).max(100).optional(),
  addresses: z.array(addressSchema).optional(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;

export {
  updateProfileSchema,
};
