import express from 'express';
import {
  getProfile,
  updateProfile,
  getDashboard,
  addFavorite,
  removeFavorite,
  getFavorites,
} from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';
import { profileValidation, idValidation } from '../utils/validators.js';
import { handleValidationErrors } from '../middleware/errorMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/profile', getProfile);
router.put('/profile', profileValidation, handleValidationErrors, updateProfile);
router.get('/dashboard', getDashboard);
router.get('/favorites', getFavorites);
router.post('/favorites/:id', idValidation, handleValidationErrors, addFavorite);
router.delete('/favorites/:id', idValidation, handleValidationErrors, removeFavorite);

export default router;
