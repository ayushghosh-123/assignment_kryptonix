const express = require('express');
const { z } = require('zod');
const paymentController = require('../controllers/paymentController');
const { authenticate, authorizeAdmin, validate } = require('../middleware/authMiddleware');

const createPaymentOrderSchema = z.object({
  amount: z.coerce.number().finite().positive('Amount must be greater than 0'),
  currency: z.string().trim().length(3).toUpperCase().default('INR'),
  receipt: z.string().trim().max(40).optional(),
  notes: z.record(z.string(), z.string()).optional(),
});

const router = express.Router();

router.post(
  '/create-order',
  authenticate,
  authorizeAdmin,
  validate(createPaymentOrderSchema),
  paymentController.createOrder
);
router.post(
  '/webhook',
  express.raw({ type: 'application/json' }),
  paymentController.handleWebhook
);

module.exports = router;
