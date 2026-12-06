const Razorpay = require('razorpay');
const razorpay = require('../config/razorpay');
const ApiError = require('../utils/ApiError');
const { HTTP_STATUS } = require('../constants/httpStatus');

const createTestOrder = async ({ amount, currency = 'INR', receipt, notes = {} }) => {
  const options = {
    amount: Math.round(amount * 100), // Convert to paise
    currency,
    receipt: receipt || `receipt_test_${Date.now()}`,
    notes,
  };

  try {
    return await razorpay.orders.create(options);
  } catch (err) {
    const message =
      err?.error?.description ||
      err?.message ||
      'Failed to initialize Razorpay order';
    throw new ApiError(
      err?.statusCode || HTTP_STATUS.BAD_REQUEST,
      message
    );
  }
};

const verifyWebhookSignature = (rawBody, signature) => {
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || 'test_webhook_secret_placeholder';
  return Razorpay.validateWebhookSignature(rawBody, signature, webhookSecret);
};

module.exports = {
  createTestOrder,
  verifyWebhookSignature,
};
