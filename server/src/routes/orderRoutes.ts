import express, { type Router } from 'express';
import * as orderController from '../controllers/orderController.js';
import { authenticate, validate } from '../middleware/authMiddleware.js';
import {
  checkoutSchema,
  verifyPaymentSchema,
  failPaymentSchema,
} from '../validators/orderValidator.js';

const router: Router = express.Router();

router.use(authenticate);

router.post('/checkout', validate(checkoutSchema), orderController.checkout);
router.post('/verify-payment', validate(verifyPaymentSchema), orderController.verifyPayment);
router.post('/fail-payment', validate(failPaymentSchema), orderController.failPayment);
router.get('/my-orders', orderController.getMyOrders);
router.get('/:id', orderController.getOrderById);

export default router;
