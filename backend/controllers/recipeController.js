import Recipe from '../models/Recipe.js';
import { uploadToCloudinary } from '../middleware/uploadMiddleware.js';

/**
 * Build query filters from request query params
 */
const buildRecipeQuery = (query) => {
  const filter = {};

  if (query.search) {
    filter.$or = [
      { title: { $regex: query.search, $options: 'i' } },
      { description: { $regex: query.search, $options: 'i' } },
    ];
  }

  if (query.category) {
    filter.category = { $regex: query.category, $options: 'i' };
  }

  if (query.difficulty) {
    filter.difficulty = query.difficulty;
  }

  if (query.maxCookingTime) {
    filter.cookingTime = { $lte: parseInt(query.maxCookingTime) };
  }

  return filter;
};

/**
 * Build sort options from query param
 */
const buildSortOption = (sort) => {
  switch (sort) {
    case 'oldest':
      return { createdAt: 1 };
    case 'alphabetical':
      return { title: 1 };
    case 'newest':
    default:
      return { createdAt: -1 };
  }
};

/**
 * @desc    Get all recipes with search, filter, sort, pagination
 * @route   GET /api/recipes
 * @access  Public
 */
export const getRecipes = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const filter = buildRecipeQuery(req.query);
    const sort = buildSortOption(req.query.sort);

    const [recipes, total] = await Promise.all([
      Recipe.find(filter)
        .populate('createdBy', 'name')
        .sort(sort)
        .skip(skip)
        .limit(limit),
      Recipe.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: recipes,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single recipe by ID
 * @route   GET /api/recipes/:id
 * @access  Public
 */
export const getRecipeById = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id).populate('createdBy', 'name email');
    if (!recipe) {
      return res.status(404).json({ success: false, message: 'Recipe not found' });
    }
    res.json({ success: true, data: recipe });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new recipe
 * @route   POST /api/recipes
 * @access  Private
 */
export const createRecipe = async (req, res, next) => {
  try {
    let imageUrl = req.body.image;

    // Upload image to Cloudinary if file provided
    if (req.file) {
      imageUrl = await uploadToCloudinary(req.file.buffer);
    }

    const recipe = await Recipe.create({
      ...req.body,
      image: imageUrl,
      createdBy: req.user._id,
    });

    const populatedRecipe = await Recipe.findById(recipe._id).populate('createdBy', 'name');
    res.status(201).json({ success: true, data: populatedRecipe });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update a recipe
 * @route   PUT /api/recipes/:id
 * @access  Private (owner only)
 */
export const updateRecipe = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      return res.status(404).json({ success: false, message: 'Recipe not found' });
    }

    if (recipe.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this recipe' });
    }

    let imageUrl = req.body.image || recipe.image;
    if (req.file) {
      imageUrl = await uploadToCloudinary(req.file.buffer);
    }

    const updatedRecipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      { ...req.body, image: imageUrl },
      { new: true, runValidators: true }
    ).populate('createdBy', 'name');

    res.json({ success: true, data: updatedRecipe });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a recipe
 * @route   DELETE /api/recipes/:id
 * @access  Private (owner only)
 */
export const deleteRecipe = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      return res.status(404).json({ success: false, message: 'Recipe not found' });
    }

    if (recipe.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this recipe' });
    }

    await recipe.deleteOne();
    res.json({ success: true, message: 'Recipe deleted successfully' });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all unique recipe categories
 * @route   GET /api/recipes/categories/list
 * @access  Public
 */
export const getCategories = async (req, res, next) => {
  try {
    const categories = await Recipe.distinct('category');
    res.json({ success: true, data: categories });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get recipes created by current user
 * @route   GET /api/recipes/my/recipes
 * @access  Private
 */
export const getMyRecipes = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const [recipes, total] = await Promise.all([
      Recipe.find({ createdBy: req.user._id })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Recipe.countDocuments({ createdBy: req.user._id }),
    ]);

    res.json({
      success: true,
      data: recipes,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    next(error);
  }
};
