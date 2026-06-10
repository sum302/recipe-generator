import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FiClock, FiUser, FiHeart, FiEdit, FiTrash2, FiArrowLeft } from 'react-icons/fi';
import { recipeAPI } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

const difficultyColors = {
  Easy: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  Medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  Hard: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

/**
 * Single recipe detail view
 */
const RecipeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated, isFavorite, toggleFavorite } = useAuth();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const { data } = await recipeAPI.getById(id);
        setRecipe(data.data);
      } catch {
        toast.error('Recipe not found');
        navigate('/recipes');
      } finally {
        setLoading(false);
      }
    };
    fetchRecipe();
  }, [id, navigate]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this recipe?')) return;
    try {
      await recipeAPI.delete(id);
      toast.success('Recipe deleted');
      navigate('/recipes');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete');
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;
  if (!recipe) return null;

  const isOwner = user?._id === recipe.createdBy?._id;
  const favorited = isFavorite(recipe._id);

  return (
    <div>
      <Link to="/recipes" className="inline-flex items-center gap-1 text-primary-500 hover:text-primary-600 mb-6">
        <FiArrowLeft /> Back to Recipes
      </Link>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-700">
        <div className="relative h-64 md:h-96">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=800';
            }}
          />
          <div className="absolute top-4 left-4 flex gap-2">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${difficultyColors[recipe.difficulty]}`}>
              {recipe.difficulty}
            </span>
            <span className="px-3 py-1 rounded-full text-sm font-medium bg-white/90 dark:bg-gray-900/90 text-primary-600">
              {recipe.category}
            </span>
          </div>
        </div>

        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">{recipe.title}</h1>
              <p className="text-gray-500 dark:text-gray-400">{recipe.description}</p>
            </div>
            <div className="flex gap-2">
              {isAuthenticated && (
                <button
                  onClick={() => toggleFavorite(recipe._id)}
                  className={`p-3 rounded-xl transition-colors ${
                    favorited
                      ? 'bg-red-500 text-white'
                      : 'border border-gray-300 dark:border-gray-600 hover:text-red-500'
                  }`}
                >
                  <FiHeart className={favorited ? 'fill-current' : ''} />
                </button>
              )}
              {isOwner && (
                <>
                  <Link
                    to={`/recipes/${id}/edit`}
                    className="p-3 rounded-xl border border-gray-300 dark:border-gray-600 hover:text-primary-500 transition-colors"
                  >
                    <FiEdit />
                  </Link>
                  <button
                    onClick={handleDelete}
                    className="p-3 rounded-xl border border-gray-300 dark:border-gray-600 hover:text-red-500 transition-colors"
                  >
                    <FiTrash2 />
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-4 mb-8 text-sm text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-1">
              <FiClock className="text-primary-500" /> {recipe.cookingTime} minutes
            </span>
            <span className="flex items-center gap-1">
              <FiUser className="text-primary-500" /> {recipe.createdBy?.name || 'Unknown'}
            </span>
            <span>
              Created {new Date(recipe.createdAt).toLocaleDateString()}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-xl font-semibold mb-4">Ingredients</h2>
              <ul className="space-y-2">
                {recipe.ingredients.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary-500 mt-2 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-4">Instructions</h2>
              <ol className="space-y-3">
                {recipe.instructions.map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="flex-shrink-0 w-7 h-7 flex items-center justify-center bg-primary-100 dark:bg-primary-900/30 text-primary-600 rounded-full text-sm font-bold">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
