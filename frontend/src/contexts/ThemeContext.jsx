import React, { createContext, useContext, wstate, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('dark');
    root.classList.add('light');
    localStorage.setItem('estatex_theme', 'light');
  }, []);

  const toggleTheme = () => {
    setTheme('light');
  };

  const isDark = false;

  return (
    <ThemeContext.Provider value={{ theme: 'light', toggleTheme, isDark }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
