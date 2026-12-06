const express = require('express');
const productController = require('../controllers/productController');
const { authenticate, authorizeAdmin, validate } = require('../middleware/authMiddleware');
const { uploadProductImage } = require('../middleware/uploadMiddleware');
const { createProductSchema, updateProductSchema } = require('../validators/productValidator');

const router = express.Router();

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

module.exports = router;
