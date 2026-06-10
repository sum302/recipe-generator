import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiBook, FiHeart, FiTrendingUp, FiCalendar } from 'react-icons/fi';
import { userAPI } from '../services/api';
import RecipeCard from '../components/RecipeCard';
import LoadingSpinner from '../components/LoadingSpinner';

/**
 * User dashboard with statistics and recent recipes
 */
const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const { data: res } = await userAPI.getDashboard();
        setData(res.data);
      } catch {
        // Handle silently
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) return <LoadingSpinner fullScreen />;
  if (!data) return <p className="text-center text-gray-500">Failed to load dashboard</p>;

  const stats = [
    { label: 'Total Recipes', value: data.totalRecipes, icon: FiBook, color: 'text-blue-500 bg-blue-50 dark:bg-blue-900/20' },
    { label: 'Favorites', value: data.favoriteCount, icon: FiHeart, color: 'text-red-500 bg-red-50 dark:bg-red-900/20' },
    { label: 'Last 7 Days', value: data.activity.recipesLast7Days, icon: FiTrendingUp, color: 'text-green-500 bg-green-50 dark:bg-green-900/20' },
    { label: 'Last 30 Days', value: data.activity.recipesLast30Days, icon: FiCalendar, color: 'text-purple-500 bg-purple-50 dark:bg-purple-900/20' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 border border-gray-100 dark:border-gray-700"
          >
            <div className={`inline-flex p-3 rounded-xl ${stat.color} mb-3`}>
              <stat.icon className="text-xl" />
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Member Since */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 mb-8 border border-gray-100 dark:border-gray-700">
        <h2 className="text-lg font-semibold mb-2">Activity Overview</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Member since {new Date(data.activity.memberSince).toLocaleDateString('en-US', {
            year: 'numeric', month: 'long', day: 'numeric',
          })}
        </p>
      </div>

      {/* Recent Recipes */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Your Recent Recipes</h2>
        <Link to="/recipes/create" className="text-primary-500 hover:text-primary-600 text-sm font-medium">
          + Create New
        </Link>
      </div>

      {data.recentRecipes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.recentRecipes.map((recipe) => (
            <RecipeCard key={recipe._id} recipe={recipe} showFavorite={false} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
          <p className="text-gray-500 dark:text-gray-400 mb-4">You haven&apos;t created any recipes yet.</p>
          <Link
            to="/recipes/create"
            className="inline-block px-6 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-xl transition-colors"
          >
            Create Your First Recipe
          </Link>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
