import { z } from 'zod';

const addToCartSchema = z.object({
  productId: z.string().trim().min(1, 'Product ID is required'),
  quantity: z.coerce.number().int('Quantity must be an integer').min(1, 'Quantity must be at least 1').default(1),
});

const updateCartItemSchema = z.object({
  quantity: z.coerce.number().int('Quantity must be an integer').min(1, 'Quantity must be at least 1'),
});

export type AddToCartInput = z.infer<typeof addToCartSchema>;
export type UpdateCartItemInput = z.infer<typeof updateCartItemSchema>;

export {
  addToCartSchema,
  updateCartItemSchema,
};
