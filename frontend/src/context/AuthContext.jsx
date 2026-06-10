import { createContext, useState, useEffect, useCallback } from 'react';
import { authAPI, userAPI } from '../services/api';
import toast from 'react-hot-toast';

export const AuthContext = createContext();

/**
 * Auth provider - manages user authentication state globally
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState([]);

  // Load user from token on mount
  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const { data } = await authAPI.getMe();
          setUser(data.data);
          setFavorites(data.data.favorites?.map((f) => (typeof f === 'object' ? f._id : f)) || []);
        } catch {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        }
      }
      setLoading(false);
    };
    loadUser();
  }, []);

  const login = async (credentials) => {
    const { data } = await authAPI.login(credentials);
    localStorage.setItem('token', data.data.token);
    localStorage.setItem('user', JSON.stringify(data.data));
    setUser(data.data);
    toast.success('Welcome back!');
    return data.data;
  };

  const register = async (userData) => {
    const { data } = await authAPI.register(userData);
    localStorage.setItem('token', data.data.token);
    localStorage.setItem('user', JSON.stringify(data.data));
    setUser(data.data);
    toast.success('Account created successfully!');
    return data.data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setFavorites([]);
    toast.success('Logged out successfully');
  };

  const isFavorite = useCallback(
    (recipeId) => favorites.includes(recipeId),
    [favorites]
  );

  const toggleFavorite = useCallback(async (recipeId) => {
    if (favorites.includes(recipeId)) {
      await userAPI.removeFavorite(recipeId);
      setFavorites((prev) => prev.filter((id) => id !== recipeId));
      toast.success('Removed from favorites');
    } else {
      await userAPI.addFavorite(recipeId);
      setFavorites((prev) => [...prev, recipeId]);
      toast.success('Added to favorites');
    }
  }, [favorites]);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        favorites,
        isFavorite,
        toggleFavorite,
        setFavorites,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
