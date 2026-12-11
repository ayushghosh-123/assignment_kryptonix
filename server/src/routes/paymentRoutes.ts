import express, { type Router } from 'express';
import { z } from 'zod';
import * as paymentController from '../controllers/paymentController.js';
import { authenticate, authorizeAdmin, validate } from '../middleware/authMiddleware.js';

const createPaymentOrderSchema = z.object({
  amount: z.coerce.number().finite().positive('Amount must be greater than 0'),
  currency: z.string().trim().length(3).toUpperCase().default('INR'),
  receipt: z.string().trim().max(40).optional(),
  notes: z.record(z.string(), z.string()).optional(),
});

const router: Router = express.Router();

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

export default router;
