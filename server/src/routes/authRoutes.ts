import express, { type Router } from 'express';
import * as authController from '../controllers/authController.js';
import { authenticate, validate } from '../middleware/authMiddleware.js';
import { authLimiter } from '../middleware/securityMiddleware.js';
import { registerSchema, loginSchema } from '../validators/authValidator.js';

const router: Router = express.Router();

router.post('/register', authLimiter, validate(registerSchema), authController.register);
router.post('/login', authLimiter, validate(loginSchema), authController.login);
router.post('/logout', authController.logout);
router.get('/me', authenticate, authController.me);

export default router;
