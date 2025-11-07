import '../styles/globals.css';
import { useEffect } from 'react';
import useStore from '../lib/store';
import { getLanguage, setLanguage } from '../lib/i18n';
import { Toaster } from 'react-hot-toast';

function MyApp({ Component, pageProps }) {
  const { darkMode, language, toggleDarkMode, setLanguage: setStoreLanguage } = useStore();

  useEffect(() => {
    // Initialize dark mode
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    if (savedDarkMode && !document.documentElement.classList.contains('dark')) {
      document.documentElement.classList.add('dark');
    }

    // Initialize language
    const savedLang = getLanguage();
    setStoreLanguage(savedLang);
    setLanguage(savedLang);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  return (
    <>
      <Component {...pageProps} />
      <Toaster position="top-right" />
    </>
  );
}

export default MyApp;

