import express, { type Router } from 'express';
import * as orderController from '../controllers/orderController.js';
import { authenticate, authorizeAdmin, validate } from '../middleware/authMiddleware.js';
import { updateOrderStatusSchema } from '../validators/orderValidator.js';

const router: Router = express.Router();

router.use(authenticate, authorizeAdmin);

router.get('/orders', orderController.getAllOrdersAdmin);
router.patch('/orders/:id/status', validate(updateOrderStatusSchema), orderController.updateOrderStatusAdmin);
router.get('/dashboard', orderController.getAdminDashboard);

export default router;
