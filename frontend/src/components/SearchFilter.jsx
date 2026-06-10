import { FiSearch, FiFilter } from 'react-icons/fi';

const CATEGORIES = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack', 'Appetizer', 'Soup', 'Salad', 'Beverage'];
const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'alphabetical', label: 'A-Z' },
];

/**
 * Search and filter bar for recipe listing
 */
const SearchFilter = ({ filters, onChange, categories = [] }) => {
  const allCategories = [...new Set([...CATEGORIES, ...categories])].sort();

  const handleChange = (key, value) => {
    onChange({ ...filters, [key]: value, page: 1 });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-4 md:p-6 mb-6 border border-gray-100 dark:border-gray-700">
      <div className="flex items-center gap-2 mb-4 text-gray-700 dark:text-gray-300">
        <FiFilter className="text-primary-500" />
        <h3 className="font-semibold">Search & Filter</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Search */}
        <div className="lg:col-span-2 relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search recipes..."
            value={filters.search || ''}
            onChange={(e) => handleChange('search', e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
          />
        </div>

        {/* Category */}
        <select
          value={filters.category || ''}
          onChange={(e) => handleChange('category', e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-primary-500 outline-none"
        >
          <option value="">All Categories</option>
          {allCategories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        {/* Difficulty */}
        <select
          value={filters.difficulty || ''}
          onChange={(e) => handleChange('difficulty', e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-primary-500 outline-none"
        >
          <option value="">All Difficulties</option>
          {DIFFICULTIES.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>

        {/* Sort */}
        <select
          value={filters.sort || 'newest'}
          onChange={(e) => handleChange('sort', e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-primary-500 outline-none"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {/* Max cooking time */}
      <div className="mt-4 flex items-center gap-3">
        <label className="text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap">
          Max cooking time:
        </label>
        <input
          type="range"
          min="15"
          max="180"
          step="15"
          value={filters.maxCookingTime || 180}
          onChange={(e) => handleChange('maxCookingTime', e.target.value)}
          className="flex-1 accent-primary-500"
        />
        <span className="text-sm font-medium text-primary-500 w-16 text-right">
          {filters.maxCookingTime || 180} min
        </span>
      </div>
    </div>
  );
};

export default SearchFilter;
