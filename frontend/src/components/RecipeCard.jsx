import { Link } from 'react-router-dom';
import { FiClock, FiHeart, FiUser } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';

const difficultyColors = {
  Easy: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  Medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  Hard: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

/**
 * Recipe card component for grid displays
 */
const RecipeCard = ({ recipe, showFavorite = true }) => {
  const { isAuthenticated, isFavorite, toggleFavorite } = useAuth();
  const favorited = isFavorite(recipe._id);

  const handleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(recipe._id);
  };

  return (
    <Link
      to={`/recipes/${recipe._id}`}
      className="group bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=400';
          }}
        />
        {showFavorite && isAuthenticated && (
          <button
            onClick={handleFavorite}
            className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-colors ${
              favorited
                ? 'bg-red-500 text-white'
                : 'bg-white/80 dark:bg-gray-900/80 text-gray-600 dark:text-gray-300 hover:text-red-500'
            }`}
            aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
          >
            <FiHeart className={favorited ? 'fill-current' : ''} />
          </button>
        )}
        <span
          className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium ${difficultyColors[recipe.difficulty]}`}
        >
          {recipe.difficulty}
        </span>
      </div>

      <div className="p-4 text-left">
        <span className="text-xs font-medium text-primary-500 uppercase tracking-wide">
          {recipe.category}
        </span>
        <h3 className="text-lg font-semibold mt-1 mb-2 line-clamp-1 group-hover:text-primary-500 transition-colors">
          {recipe.title}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-3">
          {recipe.description}
        </p>
        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
          <span className="flex items-center gap-1">
            <FiClock className="text-primary-500" />
            {recipe.cookingTime} min
          </span>
          {recipe.createdBy?.name && (
            <span className="flex items-center gap-1">
              <FiUser />
              {recipe.createdBy.name}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default RecipeCard;
