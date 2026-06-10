import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiZap } from 'react-icons/fi';
import { recipeAPI } from '../services/api';
import RecipeCard from '../components/RecipeCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuth } from '../hooks/useAuth';

/**
 * Landing page with hero section and featured recipes
 */
const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const { data } = await recipeAPI.getAll({ limit: 6, sort: 'newest' });
        setRecipes(data.data);
      } catch {
        // Silently fail on home page
      } finally {
        setLoading(false);
      }
    };
    fetchRecipes();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden mb-12 bg-gradient-to-br from-primary-500 to-primary-700 text-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=1200')] bg-cover bg-center opacity-20" />
        <div className="relative px-8 py-16 md:py-24 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Discover & Create Amazing Recipes
          </h1>
          <p className="text-lg md:text-xl text-primary-100 max-w-2xl mx-auto mb-8">
            Browse thousands of recipes, save your favorites, or let AI generate
            creative dishes from ingredients you have at home.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/recipes"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-600 font-semibold rounded-xl hover:bg-primary-50 transition-colors"
            >
              Browse Recipes <FiArrowRight />
            </Link>
            {isAuthenticated ? (
              <Link
                to="/ai-generator"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-white text-white font-semibold rounded-xl hover:bg-white/10 transition-colors"
              >
                <FiZap /> AI Generator
              </Link>
            ) : (
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-white text-white font-semibold rounded-xl hover:bg-white/10 transition-colors"
              >
                Get Started <FiArrowRight />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          { title: 'Recipe Collection', desc: 'Create, edit, and manage your personal recipe library with rich details.', icon: '📖' },
          { title: 'AI Powered', desc: 'Enter your ingredients and get creative recipe suggestions instantly.', icon: '🤖' },
          { title: 'Smart Search', desc: 'Filter by category, difficulty, cooking time, and more.', icon: '🔍' },
        ].map((feature) => (
          <div
            key={feature.title}
            className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 text-center"
          >
            <span className="text-4xl mb-3 block">{feature.icon}</span>
            <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">{feature.desc}</p>
          </div>
        ))}
      </section>

      {/* Recent Recipes */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Latest Recipes</h2>
          <Link to="/recipes" className="text-primary-500 hover:text-primary-600 font-medium flex items-center gap-1">
            View All <FiArrowRight />
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner fullScreen />
        ) : recipes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe._id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 dark:text-gray-400 py-12">
            No recipes yet. Be the first to create one!
          </p>
        )}
      </section>
    </div>
  );
};

export default Home;
