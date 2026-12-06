const express = require('express');
const orderController = require('../controllers/orderController');
const { authenticate, validate } = require('../middleware/authMiddleware');
const {
  checkoutSchema,
  verifyPaymentSchema,
  failPaymentSchema,
} = require('../validators/orderValidator');

const router = express.Router();

router.use(authenticate);

router.post('/checkout', validate(checkoutSchema), orderController.checkout);
router.post('/verify-payment', validate(verifyPaymentSchema), orderController.verifyPayment);
router.post('/fail-payment', validate(failPaymentSchema), orderController.failPayment);
router.get('/my-orders', orderController.getMyOrders);
router.get('/:id', orderController.getOrderById);

module.exports = router;
