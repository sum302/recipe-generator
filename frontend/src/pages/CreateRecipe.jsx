import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { recipeAPI } from '../services/api';
import RecipeForm from '../components/RecipeForm';
import toast from 'react-hot-toast';

/**
 * Create new recipe page
 */
const CreateRecipe = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      const { data } = await recipeAPI.create(formData);
      toast.success('Recipe created successfully!');
      navigate(`/recipes/${data.data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create recipe');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Create New Recipe</h1>
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 md:p-8 border border-gray-100 dark:border-gray-700">
        <RecipeForm onSubmit={handleSubmit} loading={loading} submitLabel="Create Recipe" />
      </div>
    </div>
  );
};

export default CreateRecipe;
