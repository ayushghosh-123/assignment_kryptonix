const express = require('express');
const userController = require('../controllers/userController');
const { authenticate, validate } = require('../middleware/authMiddleware');
const { updateProfileSchema } = require('../validators/userValidator');

const router = express.Router();

router.use(authenticate);

router.get('/profile', userController.getProfile);
router.put('/profile', validate(updateProfileSchema), userController.updateProfile);

module.exports = router;
