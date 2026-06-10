import axios from 'axios';

/**
 * Axios instance with base configuration
 * Attaches JWT token from localStorage on each request
 */
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
});

// Request interceptor - attach auth token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    // Let browser set multipart boundary for FormData uploads
    if (config.data instanceof FormData) {
      delete config.headers['Content-Type'];
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle auth errors globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  getMe: () => API.get('/auth/me'),
};

// Recipe API
export const recipeAPI = {
  getAll: (params) => API.get('/recipes', { params }),
  getById: (id) => API.get(`/recipes/${id}`),
  create: (data) => API.post('/recipes', data),
  update: (id, data) => API.put(`/recipes/${id}`, data),
  delete: (id) => API.delete(`/recipes/${id}`),
  getCategories: () => API.get('/recipes/categories/list'),
  getMyRecipes: (params) => API.get('/recipes/my/recipes', { params }),
};

// User API
export const userAPI = {
  getProfile: () => API.get('/users/profile'),
  updateProfile: (data) => API.put('/users/profile', data),
  getDashboard: () => API.get('/users/dashboard'),
  getFavorites: () => API.get('/users/favorites'),
  addFavorite: (id) => API.post(`/users/favorites/${id}`),
  removeFavorite: (id) => API.delete(`/users/favorites/${id}`),
};

// AI API
export const aiAPI = {
  generate: (ingredients) => API.post('/ai/generate', { ingredients }),
};

export default API;
