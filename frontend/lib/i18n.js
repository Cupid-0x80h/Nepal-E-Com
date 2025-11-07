import en from '../i18n/en.json';
import ne from '../i18n/ne.json';

const translations = {
  en,
  ne,
};

let currentLanguage = 'en';

export const setLanguage = (lang) => {
  if (translations[lang]) {
    currentLanguage = lang;
    if (typeof window !== 'undefined') {
      localStorage.setItem('language', lang);
      document.documentElement.lang = lang;
      if (lang === 'ne') {
        document.documentElement.dir = 'ltr';
      } else {
        document.documentElement.dir = 'ltr';
      }
    }
  }
};

export const getLanguage = () => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('language');
    if (saved && translations[saved]) {
      currentLanguage = saved;
    }
  }
  return currentLanguage;
};

export const t = (key, params = {}) => {
  const keys = key.split('.');
  let value = translations[currentLanguage];

  for (const k of keys) {
    if (value && value[k]) {
      value = value[k];
    } else {
      return key;
    }
  }

  if (typeof value !== 'string') {
    return key;
  }

  // Simple parameter replacement
  return value.replace(/\{\{(\w+)\}\}/g, (match, param) => {
    return params[param] || match;
  });
};

// Initialize language on load
if (typeof window !== 'undefined') {
  getLanguage();
  setLanguage(currentLanguage);
}

