import { z } from 'zod';

const shippingAddressSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required'),
  phone: z.string().trim().min(6, 'Phone number is required'),
  street: z.string().trim().min(3, 'Street address is required'),
  city: z.string().trim().min(2, 'City is required'),
  state: z.string().trim().min(2, 'State is required'),
  postalCode: z.string().trim().min(3, 'Postal code is required'),
  country: z.string().trim().default('India'),
});

const checkoutSchema = z.object({
  shippingAddress: shippingAddressSchema,
});

const verifyPaymentSchema = z.object({
  razorpayOrderId: z.string().trim().min(1, 'Razorpay order ID is required'),
  razorpayPaymentId: z.string().trim().min(1, 'Razorpay payment ID is required'),
  razorpaySignature: z.string().trim().min(1, 'Razorpay signature is required'),
});

const failPaymentSchema = z.object({
  razorpayOrderId: z.string().trim().min(1, 'Razorpay order ID is required'),
  reason: z.string().trim().optional(),
});

const updateOrderStatusSchema = z.object({
  orderStatus: z.enum(['pending', 'confirmed', 'shipped', 'delivered', 'cancelled']),
});

export type ShippingAddressInput = z.infer<typeof shippingAddressSchema>;
export type VerifyPaymentInput = z.infer<typeof verifyPaymentSchema>;
export type FailPaymentInput = z.infer<typeof failPaymentSchema>;

export {
  checkoutSchema,
  verifyPaymentSchema,
  failPaymentSchema,
  updateOrderStatusSchema,
};
