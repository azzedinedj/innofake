import React, { createContext, useState, useContext, useEffect } from 'react';
import { useColorScheme } from 'react-native';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(systemColorScheme === 'dark');

  useEffect(() => {
    setIsDarkMode(systemColorScheme === 'dark');
  }, [systemColorScheme]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const theme = {
    isDarkMode,
    toggleTheme,
    colors: {
      background: isDarkMode ? '#000000' : '#ffffff',
      surface: isDarkMode ? '#1a1a1a' : '#ffffff',
      secondaryBackground: isDarkMode ? '#0a0a0a' : '#fafafa',
      text: isDarkMode ? '#ffffff' : '#000000',
      textSecondary: isDarkMode ? '#a0a0a0' : '#666666',
      textTertiary: isDarkMode ? '#666666' : '#999999',
      border: isDarkMode ? '#2a2a2a' : '#dbdbdb',
      borderLight: isDarkMode ? '#1a1a1a' : '#f0f0f0',
      icon: isDarkMode ? '#ffffff' : '#000000',
      iconSecondary: isDarkMode ? '#a0a0a0' : '#666666',
      shadow: isDarkMode ? '#000000' : '#000000',
      unverifiedButton: '#9ca3af',
      fakeButton: '#ef4444',
      trueButton: '#22c55e',
      loadingButton: '#6366f1',
      primary: '#6366f1',
      heart: '#e1306c',
    },
  };

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

