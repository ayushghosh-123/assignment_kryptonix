import Razorpay from 'razorpay';
import razorpay from '../config/razorpay.js';
import ApiError from '../utils/ApiError.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';

interface CreateOrderInput {
  amount: number;
  currency?: string;
  receipt?: string;
  notes?: Record<string, string>;
}

const createTestOrder = async ({
  amount,
  currency = 'INR',
  receipt,
  notes = {},
}: CreateOrderInput) => {
  const options = {
    amount: Math.round(amount * 100), // Convert to paise
    currency,
    receipt: receipt || `receipt_test_${Date.now()}`,
    notes,
  };

  try {
    return await razorpay.orders.create(options);
  } catch (err) {
    const errorObj = err as { statusCode?: number; message?: string; error?: { description?: string } };
    const message =
      errorObj?.error?.description ||
      errorObj?.message ||
      'Failed to initialize Razorpay order';
    throw new ApiError(
      errorObj?.statusCode || HTTP_STATUS.BAD_REQUEST,
      message
    );
  }
};

const verifyWebhookSignature = (rawBody: string, signature: string): boolean => {
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || 'test_webhook_secret_placeholder';
  return Razorpay.validateWebhookSignature(rawBody, signature, webhookSecret);
};

export {
  createTestOrder,
  verifyWebhookSignature,
};
