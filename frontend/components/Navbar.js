import Link from 'next/link';
import { useRouter } from 'next/router';
import useStore from '../lib/store';
import { t, getLanguage, setLanguage } from '../lib/i18n';
import { useEffect, useState } from 'react';
import { getCurrentUser, logout } from '../lib/auth';

export default function Navbar() {
  const router = useRouter();
  const { user, darkMode, language, setUser, toggleDarkMode, setLanguage: setStoreLanguage, clearUser } = useStore();
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    loadUser();
    loadCart();
  }, []);

  const loadUser = async () => {
    const currentUser = await getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
  };

  const loadCart = async () => {
    // Load cart count from API
    // This is a placeholder - implement based on your cart API
  };

  const handleLogout = () => {
    logout();
    clearUser();
  };

  const handleLanguageChange = (lang) => {
    setStoreLanguage(lang);
    setLanguage(lang);
  };

  const lang = getLanguage();

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-primary-600 dark:text-primary-400">
              NepalECom
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400">
              {t('nav.home')}
            </Link>
            <Link href="/products" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400">
              {t('nav.products')}
            </Link>
            {user && (
              <>
                <Link href="/cart" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 relative">
                  {t('nav.cart')}
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </Link>
                <Link href="/profile" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400">
                  {t('nav.profile')}
                </Link>
                {user.role === 'admin' && (
                  <Link href="/admin/dashboard" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400">
                    {t('nav.admin')}
                  </Link>
                )}
              </>
            )}
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              aria-label="Toggle dark mode"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>

            <div className="flex space-x-2">
              <button
                onClick={() => handleLanguageChange('en')}
                className={`px-2 py-1 rounded ${lang === 'en' ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
              >
                EN
              </button>
              <button
                onClick={() => handleLanguageChange('ne')}
                className={`px-2 py-1 rounded ${lang === 'ne' ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
              >
                ने
              </button>
            </div>

            {user ? (
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
              >
                {t('nav.logout')}
              </button>
            ) : (
              <div className="flex space-x-2">
                <Link href="/login" className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400">
                  {t('nav.login')}
                </Link>
                <Link href="/register" className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700">
                  {t('nav.register')}
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

