const express = require('express');
const authController = require('../controllers/authController');
const { authenticate, validate } = require('../middleware/authMiddleware');
const { authLimiter } = require('../middleware/securityMiddleware');
const { registerSchema, loginSchema } = require('../validators/authValidator');

const router = express.Router();

router.post('/register', authLimiter, validate(registerSchema), authController.register);
router.post('/login', authLimiter, validate(loginSchema), authController.login);
router.post('/logout', authController.logout);
router.get('/me', authenticate, authController.me);

module.exports = router;
