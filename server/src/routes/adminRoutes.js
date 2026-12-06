const express = require('express');
const orderController = require('../controllers/orderController');
const { authenticate, authorizeAdmin, validate } = require('../middleware/authMiddleware');
const { updateOrderStatusSchema } = require('../validators/orderValidator');

const router = express.Router();

router.use(authenticate, authorizeAdmin);

router.get('/orders', orderController.getAllOrdersAdmin);
router.patch('/orders/:id/status', validate(updateOrderStatusSchema), orderController.updateOrderStatusAdmin);
router.get('/dashboard', orderController.getAdminDashboard);

module.exports = router;
