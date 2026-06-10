import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiSun, FiMoon, FiLogOut } from 'react-icons/fi';
import { MdRestaurant } from 'react-icons/md';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/recipes', label: 'Recipes' },
  { to: '/ai-generator', label: 'AI Generator', auth: true },
  { to: '/dashboard', label: 'Dashboard', auth: true },
  { to: '/favorites', label: 'Favorites', auth: true },
];

/**
 * Main navigation bar with responsive mobile menu
 */
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const { darkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'text-primary-500 bg-primary-50 dark:bg-primary-900/20'
        : 'text-gray-600 dark:text-gray-300 hover:text-primary-500 hover:bg-gray-100 dark:hover:bg-gray-800'
    }`;

  const filteredLinks = navLinks.filter((link) => !link.auth || isAuthenticated);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-primary-500">
            <MdRestaurant className="text-2xl" />
            <span className="hidden sm:inline">RecipeGen</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {filteredLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass} end={link.to === '/'}>
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle theme"
            >
              {darkMode ? <FiSun className="text-yellow-400" /> : <FiMoon />}
            </button>

            {isAuthenticated ? (
              <div className="hidden md:flex items-center gap-2">
                <Link
                  to="/recipes/create"
                  className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium rounded-lg transition-colors"
                >
                  + New Recipe
                </Link>
                <Link to="/profile" className="px-3 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary-500">
                  {user?.name}
                </Link>
                <button onClick={handleLogout} className="p-2 text-gray-500 hover:text-red-500 transition-colors" aria-label="Logout">
                  <FiLogOut />
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link to="/login" className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary-500">
                  Login
                </Link>
                <Link to="/register" className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium rounded-lg transition-colors">
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Toggle menu"
            >
              {menuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-4 space-y-2">
          {filteredLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={linkClass}
              end={link.to === '/'}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          {isAuthenticated ? (
            <>
              <Link to="/recipes/create" onClick={() => setMenuOpen(false)} className="block px-3 py-2 text-primary-500 font-medium">
                + New Recipe
              </Link>
              <Link to="/profile" onClick={() => setMenuOpen(false)} className="block px-3 py-2 text-gray-600 dark:text-gray-300">
                Profile ({user?.name})
              </Link>
              <button onClick={handleLogout} className="block w-full text-left px-3 py-2 text-red-500">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)} className="block px-3 py-2 text-gray-600 dark:text-gray-300">
                Login
              </Link>
              <Link to="/register" onClick={() => setMenuOpen(false)} className="block px-3 py-2 text-primary-500 font-medium">
                Sign Up
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
