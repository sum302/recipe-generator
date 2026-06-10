import User from '../models/User.js';
import Recipe from '../models/Recipe.js';

/**
 * @desc    Get user profile
 * @route   GET /api/users/profile
 * @access  Private
 */
export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id)
      .select('-password')
      .populate('favorites', 'title image cookingTime difficulty category createdAt');

    res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update user profile
 * @route   PUT /api/users/profile
 * @access  Private
 */
export const updateProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    if (req.body.name) user.name = req.body.name;
    if (req.body.email) {
      const emailExists = await User.findOne({ email: req.body.email, _id: { $ne: user._id } });
      if (emailExists) {
        return res.status(400).json({ success: false, message: 'Email already in use' });
      }
      user.email = req.body.email;
    }

    const updatedUser = await user.save();

    res.json({
      success: true,
      data: {
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get user dashboard statistics
 * @route   GET /api/users/dashboard
 * @access  Private
 */
export const getDashboard = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const [totalRecipes, favoriteCount, recentRecipes, user] = await Promise.all([
      Recipe.countDocuments({ createdBy: userId }),
      User.findById(userId).select('favorites'),
      Recipe.find({ createdBy: userId })
        .sort({ createdAt: -1 })
        .limit(5)
        .select('title image cookingTime difficulty category createdAt'),
      User.findById(userId).select('createdAt'),
    ]);

    // Activity stats: recipes created in last 7 and 30 days
    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const [recipesLast7Days, recipesLast30Days] = await Promise.all([
      Recipe.countDocuments({ createdBy: userId, createdAt: { $gte: sevenDaysAgo } }),
      Recipe.countDocuments({ createdBy: userId, createdAt: { $gte: thirtyDaysAgo } }),
    ]);

    res.json({
      success: true,
      data: {
        totalRecipes,
        favoriteCount: favoriteCount?.favorites?.length || 0,
        recentRecipes,
        activity: {
          recipesLast7Days,
          recipesLast30Days,
          memberSince: user.createdAt,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Add recipe to favorites
 * @route   POST /api/users/favorites/:id
 * @access  Private
 */
export const addFavorite = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      return res.status(404).json({ success: false, message: 'Recipe not found' });
    }

    const user = await User.findById(req.user._id);
    if (user.favorites.includes(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Recipe already in favorites' });
    }

    user.favorites.push(req.params.id);
    await user.save();

    res.json({ success: true, message: 'Recipe added to favorites' });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Remove recipe from favorites
 * @route   DELETE /api/users/favorites/:id
 * @access  Private
 */
export const removeFavorite = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    const index = user.favorites.indexOf(req.params.id);

    if (index === -1) {
      return res.status(400).json({ success: false, message: 'Recipe not in favorites' });
    }

    user.favorites.splice(index, 1);
    await user.save();

    res.json({ success: true, message: 'Recipe removed from favorites' });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get user's favorite recipes
 * @route   GET /api/users/favorites
 * @access  Private
 */
export const getFavorites = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate({
      path: 'favorites',
      populate: { path: 'createdBy', select: 'name' },
    });

    res.json({ success: true, data: user.favorites });
  } catch (error) {
    next(error);
  }
};
