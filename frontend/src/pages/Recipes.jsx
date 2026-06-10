import { useEffect, useState } from 'react';
import { recipeAPI } from '../services/api';
import RecipeCard from '../components/RecipeCard';
import SearchFilter from '../components/SearchFilter';
import Pagination from '../components/Pagination';
import LoadingSpinner from '../components/LoadingSpinner';

/**
 * Recipe listing page with search, filter, sort, and pagination
 */
const Recipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    difficulty: '',
    maxCookingTime: 180,
    sort: 'newest',
    page: 1,
    limit: 9,
  });
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });

  useEffect(() => {
    recipeAPI.getCategories().then(({ data }) => setCategories(data.data)).catch(() => {});
  }, []);

  useEffect(() => {
    const fetchRecipes = async () => {
      setLoading(true);
      try {
        const params = { ...filters };
        if (!params.search) delete params.search;
        if (!params.category) delete params.category;
        if (!params.difficulty) delete params.difficulty;
        if (params.maxCookingTime >= 180) delete params.maxCookingTime;

        const { data } = await recipeAPI.getAll(params);
        setRecipes(data.data);
        setPagination(data.pagination);
      } catch {
        setRecipes([]);
      } finally {
        setLoading(false);
      }
    };

    const debounce = setTimeout(fetchRecipes, 300);
    return () => clearTimeout(debounce);
  }, [filters]);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">All Recipes</h1>

      <SearchFilter filters={filters} onChange={setFilters} categories={categories} />

      {loading ? (
        <LoadingSpinner fullScreen />
      ) : recipes.length > 0 ? (
        <>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            Showing {recipes.length} of {pagination.total} recipes
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe._id} recipe={recipe} />
            ))}
          </div>
          <Pagination
            page={pagination.page}
            pages={pagination.pages}
            onPageChange={(page) => setFilters({ ...filters, page })}
          />
        </>
      ) : (
        <p className="text-center text-gray-500 dark:text-gray-400 py-12">
          No recipes found. Try adjusting your filters.
        </p>
      )}
    </div>
  );
};

export default Recipes;
