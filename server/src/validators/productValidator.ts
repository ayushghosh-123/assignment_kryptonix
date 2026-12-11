import { z } from 'zod';

const safeHttpUrl = z
  .string()
  .trim()
  .url('Image must be a valid URL')
  .refine((val) => {
    try {
      const parsed = new URL(val);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
      return false;
    }
  }, 'Image URL must use http or https protocol');

const createProductSchema = z.object({
  name: z.string().trim().min(2, 'Product name must be at least 2 characters').max(200),
  price: z.coerce.number().finite().min(0, 'Price cannot be negative'),
  description: z.string().trim().min(5, 'Description must be at least 5 characters').max(2000),
  image: safeHttpUrl.optional(),
  category: z.string().trim().min(2, 'Category is required').max(100),
  stock: z.coerce.number().int('Stock must be an integer').min(0, 'Stock cannot be negative'),
});

const updateProductSchema = createProductSchema.partial();

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;

export {
  createProductSchema,
  updateProductSchema,
};
