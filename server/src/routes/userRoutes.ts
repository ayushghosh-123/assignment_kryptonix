import express, { type Router } from 'express';
import * as userController from '../controllers/userController.js';
import { authenticate, validate } from '../middleware/authMiddleware.js';
import { updateProfileSchema } from '../validators/userValidator.js';

const router: Router = express.Router();

router.use(authenticate);

router.get('/profile', userController.getProfile);
router.put('/profile', validate(updateProfileSchema), userController.updateProfile);

export default router;
