import { useEffect, useState } from 'react';
import { userAPI } from '../services/api';
import RecipeCard from '../components/RecipeCard';
import LoadingSpinner from '../components/LoadingSpinner';

/**
 * User's favorite recipes page
 */
const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const { data } = await userAPI.getFavorites();
        setFavorites(data.data);
      } catch {
        setFavorites([]);
      } finally {
        setLoading(false);
      }
    };
    fetchFavorites();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">My Favorites</h1>

      {loading ? (
        <LoadingSpinner fullScreen />
      ) : favorites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((recipe) => (
            <RecipeCard key={recipe._id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
          <p className="text-gray-500 dark:text-gray-400 text-lg mb-2">No favorite recipes yet</p>
          <p className="text-gray-400 dark:text-gray-500 text-sm">
            Browse recipes and click the heart icon to save your favorites.
          </p>
        </div>
      )}
    </div>
  );
};

export default Favorites;
