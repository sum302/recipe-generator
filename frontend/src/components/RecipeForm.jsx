import { useState } from 'react';
import { FiPlus, FiTrash2, FiUpload } from 'react-icons/fi';

const CATEGORIES = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack', 'Appetizer', 'Soup', 'Salad', 'Beverage'];

/**
 * Reusable recipe create/edit form
 */
const RecipeForm = ({ initialData = {}, onSubmit, loading, submitLabel = 'Save Recipe' }) => {
  const [form, setForm] = useState({
    title: initialData.title || '',
    description: initialData.description || '',
    ingredients: initialData.ingredients?.length ? initialData.ingredients : [''],
    instructions: initialData.instructions?.length ? initialData.instructions : [''],
    cookingTime: initialData.cookingTime || 30,
    difficulty: initialData.difficulty || 'Easy',
    category: initialData.category || 'Dinner',
    image: initialData.image || '',
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(initialData.image || '');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = 'Title is required';
    if (!form.description.trim()) newErrors.description = 'Description is required';
    if (form.ingredients.filter((i) => i.trim()).length === 0) newErrors.ingredients = 'At least one ingredient required';
    if (form.instructions.filter((i) => i.trim()).length === 0) newErrors.instructions = 'At least one instruction required';
    if (form.cookingTime < 1) newErrors.cookingTime = 'Cooking time must be at least 1 minute';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('description', form.description);
    formData.append('ingredients', JSON.stringify(form.ingredients.filter((i) => i.trim())));
    formData.append('instructions', JSON.stringify(form.instructions.filter((i) => i.trim())));
    formData.append('cookingTime', form.cookingTime);
    formData.append('difficulty', form.difficulty);
    formData.append('category', form.category);
    if (imageFile) {
      formData.append('image', imageFile);
    } else if (form.image) {
      formData.append('image', form.image);
    }

    onSubmit(formData);
  };

  const updateListItem = (field, index, value) => {
    const updated = [...form[field]];
    updated[index] = value;
    setForm({ ...form, [field]: updated });
  };

  const addListItem = (field) => {
    setForm({ ...form, [field]: [...form[field], ''] });
  };

  const removeListItem = (field, index) => {
    if (form[field].length <= 1) return;
    setForm({ ...form, [field]: form[field].filter((_, i) => i !== index) });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const inputClass = (field) =>
    `w-full px-4 py-2.5 rounded-xl border ${
      errors[field] ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
    } bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none`;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Image Upload */}
      <div>
        <label className="block text-sm font-medium mb-2">Recipe Image</label>
        <div className="flex items-center gap-4">
          {imagePreview && (
            <img src={imagePreview} alt="Preview" className="w-24 h-24 rounded-xl object-cover" />
          )}
          <label className="flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 cursor-pointer hover:border-primary-500 transition-colors">
            <FiUpload />
            <span>Upload Image</span>
            <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
          </label>
        </div>
        <input
          type="url"
          placeholder="Or paste image URL"
          value={form.image}
          onChange={(e) => {
            setForm({ ...form, image: e.target.value });
            if (!imageFile) setImagePreview(e.target.value);
          }}
          className={`${inputClass()} mt-2`}
        />
      </div>

      {/* Title & Description */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Title *</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className={inputClass('title')}
            placeholder="Recipe title"
          />
          {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Category *</label>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className={inputClass()}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Description *</label>
        <textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          rows={3}
          className={inputClass('description')}
          placeholder="Brief description of the recipe"
        />
        {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
      </div>

      {/* Cooking Time & Difficulty */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Cooking Time (minutes) *</label>
          <input
            type="number"
            min="1"
            value={form.cookingTime}
            onChange={(e) => setForm({ ...form, cookingTime: parseInt(e.target.value) || 0 })}
            className={inputClass('cookingTime')}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Difficulty *</label>
          <select
            value={form.difficulty}
            onChange={(e) => setForm({ ...form, difficulty: e.target.value })}
            className={inputClass()}
          >
            {['Easy', 'Medium', 'Hard'].map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Ingredients */}
      <div>
        <label className="block text-sm font-medium mb-2">Ingredients *</label>
        {form.ingredients.map((item, i) => (
          <div key={i} className="flex gap-2 mb-2">
            <input
              type="text"
              value={item}
              onChange={(e) => updateListItem('ingredients', i, e.target.value)}
              className={inputClass()}
              placeholder={`Ingredient ${i + 1}`}
            />
            <button
              type="button"
              onClick={() => removeListItem('ingredients', i)}
              className="p-2.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl"
            >
              <FiTrash2 />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => addListItem('ingredients')}
          className="flex items-center gap-1 text-sm text-primary-500 hover:text-primary-600 mt-1"
        >
          <FiPlus /> Add Ingredient
        </button>
        {errors.ingredients && <p className="text-red-500 text-sm mt-1">{errors.ingredients}</p>}
      </div>

      {/* Instructions */}
      <div>
        <label className="block text-sm font-medium mb-2">Instructions *</label>
        {form.instructions.map((item, i) => (
          <div key={i} className="flex gap-2 mb-2">
            <span className="flex-shrink-0 w-8 h-10 flex items-center justify-center bg-primary-100 dark:bg-primary-900/30 text-primary-600 rounded-xl text-sm font-bold">
              {i + 1}
            </span>
            <input
              type="text"
              value={item}
              onChange={(e) => updateListItem('instructions', i, e.target.value)}
              className={inputClass()}
              placeholder={`Step ${i + 1}`}
            />
            <button
              type="button"
              onClick={() => removeListItem('instructions', i)}
              className="p-2.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl"
            >
              <FiTrash2 />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => addListItem('instructions')}
          className="flex items-center gap-1 text-sm text-primary-500 hover:text-primary-600 mt-1"
        >
          <FiPlus /> Add Step
        </button>
        {errors.instructions && <p className="text-red-500 text-sm mt-1">{errors.instructions}</p>}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-xl transition-colors disabled:opacity-50"
      >
        {loading ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
};

export default RecipeForm;
