import express from 'express';
import { generateRecipe } from '../controllers/aiController.js';
import { protect } from '../middleware/authMiddleware.js';
import { aiGenerateValidation } from '../utils/validators.js';
import { handleValidationErrors } from '../middleware/errorMiddleware.js';

const router = express.Router();

router.post('/generate', protect, aiGenerateValidation, handleValidationErrors, generateRecipe);

export default router;
