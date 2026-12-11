import express, { type Router } from 'express';
import * as cartController from '../controllers/cartController.js';
import { authenticate, validate } from '../middleware/authMiddleware.js';
import { addToCartSchema, updateCartItemSchema } from '../validators/cartValidator.js';

const router: Router = express.Router();

router.use(authenticate);

router.get('/', cartController.getCart);
router.post('/', validate(addToCartSchema), cartController.addToCart);
router.patch('/:productId', validate(updateCartItemSchema), cartController.updateCartItem);
router.delete('/:productId', cartController.removeCartItem);
router.delete('/', cartController.clearCart);

export default router;
