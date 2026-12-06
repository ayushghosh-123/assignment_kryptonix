const express = require('express');
const cartController = require('../controllers/cartController');
const { authenticate, validate } = require('../middleware/authMiddleware');
const { addToCartSchema, updateCartItemSchema } = require('../validators/cartValidator');

const router = express.Router();

router.use(authenticate);

router.get('/', cartController.getCart);
router.post('/', validate(addToCartSchema), cartController.addToCart);
router.patch('/:productId', validate(updateCartItemSchema), cartController.updateCartItem);
router.delete('/:productId', cartController.removeCartItem);
router.delete('/', cartController.clearCart);

module.exports = router;
