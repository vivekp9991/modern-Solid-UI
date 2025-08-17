/**
 * Theme management utilities for dark/light mode switching
 */

const THEME_KEY = 'pp_theme';

export const getStoredTheme = () => {
  try {
    return localStorage.getItem(THEME_KEY) || 'light';
  } catch (error) {
    console.warn('localStorage not available, using default theme');
    return 'light';
  }
};

export const setStoredTheme = (theme) => {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    console.warn('localStorage not available, theme not persisted');
  }
};

export const applyTheme = (theme) => {
  const validTheme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', validTheme);
  return validTheme;
};

export const setTheme = (theme) => {
  const appliedTheme = applyTheme(theme);
  setStoredTheme(appliedTheme);
  return appliedTheme;
};

export const toggleTheme = () => {
  const currentTheme = getStoredTheme();
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  return setTheme(newTheme);
};

export const initTheme = () => {
  const savedTheme = getStoredTheme();
  return applyTheme(savedTheme);
};

// Media query listener for system preference
export const watchSystemTheme = (callback) => {
  if (typeof window !== 'undefined' && window.matchMedia) {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleChange = (e) => {
      const systemTheme = e.matches ? 'dark' : 'light';
      callback(systemTheme);
    };
    
    mediaQuery.addEventListener('change', handleChange);
    
    // Return cleanup function
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }
  
  return () => {}; // No-op cleanup
};