import express from 'express';
import {
  getRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
  getCategories,
  getMyRecipes,
} from '../controllers/recipeController.js';
import { protect } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';
import { recipeValidation, idValidation, queryValidation } from '../utils/validators.js';
import { handleValidationErrors } from '../middleware/errorMiddleware.js';

const router = express.Router();

// Static routes before parameterized routes
router.get('/categories/list', getCategories);
router.get('/my/recipes', protect, getMyRecipes);

router
  .route('/')
  .get(queryValidation, handleValidationErrors, getRecipes)
  .post(protect, upload.single('image'), parseRecipeBody, recipeValidation, handleValidationErrors, createRecipe);

router
  .route('/:id')
  .get(idValidation, handleValidationErrors, getRecipeById)
  .put(protect, upload.single('image'), parseRecipeBody, idValidation, recipeValidation, handleValidationErrors, updateRecipe)
  .delete(protect, idValidation, handleValidationErrors, deleteRecipe);

/**
 * Parse JSON string fields from multipart form data
 */
function parseRecipeBody(req, res, next) {
  const arrayFields = ['ingredients', 'instructions'];
  arrayFields.forEach((field) => {
    if (typeof req.body[field] === 'string') {
      try {
        req.body[field] = JSON.parse(req.body[field]);
      } catch {
        req.body[field] = req.body[field].split(',').map((s) => s.trim()).filter(Boolean);
      }
    }
  });
  if (req.body.cookingTime) {
    req.body.cookingTime = parseInt(req.body.cookingTime);
  }
  next();
}

export default router;
