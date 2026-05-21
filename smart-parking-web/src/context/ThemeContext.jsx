import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark'); // Default to dark as per DESIGN.md

  useEffect(() => {
    // Only support dark mode for this prototype, but allow structural toggling
    document.documentElement.classList.add('dark');
  }, [theme]);

  const toggleTheme = () => {
    // Left empty intentionally to enforce the dark IoT theme
    console.log("Theme is locked to dark mode for the Smart Campus prototype.");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
