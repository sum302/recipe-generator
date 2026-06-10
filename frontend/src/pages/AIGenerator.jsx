import { useState } from 'react';
import { FiZap, FiClock } from 'react-icons/fi';
import { aiAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

/**
 * AI-powered recipe generator page
 */
const AIGenerator = () => {
  const [ingredients, setIngredients] = useState('');
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!ingredients.trim()) {
      toast.error('Please enter some ingredients');
      return;
    }

    setLoading(true);
    setRecipe(null);
    try {
      const { data } = await aiAPI.generate(ingredients);
      setRecipe(data.data);
      toast.success('Recipe generated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to generate recipe');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2 flex items-center justify-center gap-2">
          <FiZap className="text-primary-500" /> AI Recipe Generator
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          Enter the ingredients you have, and AI will suggest a delicious recipe.
        </p>
      </div>

      <form onSubmit={handleGenerate} className="mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-100 dark:border-gray-700">
          <label className="block text-sm font-medium mb-2">Available Ingredients</label>
          <textarea
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            rows={4}
            placeholder="e.g. chicken, rice, garlic, soy sauce, broccoli, olive oil..."
            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-primary-500 outline-none resize-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 py-3 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-xl transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <LoadingSpinner size="sm" /> Generating...
              </>
            ) : (
              <>
                <FiZap /> Generate Recipe
              </>
            )}
          </button>
        </div>
      </form>

      {recipe && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-700 animate-fade-in">
          <div className="bg-gradient-to-r from-primary-500 to-primary-600 p-6 text-white">
            <h2 className="text-2xl font-bold">{recipe.name}</h2>
            {recipe.cookingTime && (
              <p className="flex items-center gap-1 mt-2 text-primary-100">
                <FiClock /> {recipe.cookingTime}
              </p>
            )}
          </div>

          <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-3">Ingredients</h3>
              <ul className="space-y-2">
                {recipe.ingredients?.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span className="w-2 h-2 rounded-full bg-primary-500 mt-1.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3">Instructions</h3>
              <ol className="space-y-3">
                {recipe.instructions?.map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm">
                    <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-primary-100 dark:bg-primary-900/30 text-primary-600 rounded-full text-xs font-bold">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {recipe.nutritionalInfo && (
            <div className="px-6 md:px-8 pb-8">
              <h3 className="text-lg font-semibold mb-3">Nutritional Information</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {Object.entries(recipe.nutritionalInfo).map(([key, value]) => (
                  <div
                    key={key}
                    className="text-center p-3 bg-gray-50 dark:bg-gray-900 rounded-xl"
                  >
                    <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{key}</p>
                    <p className="font-semibold text-primary-600">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AIGenerator;
