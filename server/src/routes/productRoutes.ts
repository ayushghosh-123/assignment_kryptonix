import express, { type Router } from 'express';
import * as productController from '../controllers/productController.js';
import { authenticate, authorizeAdmin, validate } from '../middleware/authMiddleware.js';
import { uploadProductImage } from '../middleware/uploadMiddleware.js';
import { createProductSchema, updateProductSchema } from '../validators/productValidator.js';

const router: Router = express.Router();

// Authenticated customer catalog and product details
router.get('/', authenticate, productController.getProducts);
router.get('/:id', authenticate, productController.getProduct);

// Admin endpoints
router.post(
  '/',
  authenticate,
  authorizeAdmin,
  uploadProductImage.single('image'),
  validate(createProductSchema),
  productController.createProduct
);

router.put(
  '/:id',
  authenticate,
  authorizeAdmin,
  uploadProductImage.single('image'),
  validate(updateProductSchema),
  productController.updateProduct
);

router.delete(
  '/:id',
  authenticate,
  authorizeAdmin,
  productController.deleteProduct
);

export default router;
