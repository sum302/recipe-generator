import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { recipeAPI } from '../services/api';
import RecipeForm from '../components/RecipeForm';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

/**
 * Edit existing recipe page
 */
const EditRecipe = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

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

  const handleSubmit = async (formData) => {
    setSaving(true);
    try {
      await recipeAPI.update(id, formData);
      toast.success('Recipe updated successfully!');
      navigate(`/recipes/${id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update recipe');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Edit Recipe</h1>
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 md:p-8 border border-gray-100 dark:border-gray-700">
        <RecipeForm
          initialData={recipe}
          onSubmit={handleSubmit}
          loading={saving}
          submitLabel="Update Recipe"
        />
      </div>
    </div>
  );
};

export default EditRecipe;
