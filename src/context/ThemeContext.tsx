// src/context/ThemeContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';

type Theme = 'light';

interface ThemeContextType {
  // Main website theme
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void; // kept for compatibility, no-op
  
  // Admin-specific theme
  adminTheme: Theme;
  setAdminTheme: (theme: Theme) => void;
  toggleAdminTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Initialize main website theme from localStorage or default to 'light'
  const [theme, setTheme] = useState<Theme>('light');

  // Initialize admin theme from localStorage or default to 'light'
  const [adminTheme, setAdminTheme] = useState<Theme>('light');

  // Toggle functions
  const toggleTheme = () => {};

  const toggleAdminTheme = () => {
    setAdminTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  // Update localStorage and apply main theme when it changes
  useEffect(() => {
    localStorage.setItem('theme', 'light');
    document.documentElement.classList.remove('dark');
    document.documentElement.classList.add('light');
  }, [theme]);

  // Update localStorage for admin theme when it changes
  useEffect(() => {
    localStorage.setItem('adminTheme', 'light');
    if (window.location.pathname.startsWith('/admin')) {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [adminTheme]);

  // Listen for route changes to apply the correct theme
  useEffect(() => {
    const handleRouteChange = () => {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    };

    // Set initial theme
    handleRouteChange();

    // Listen for popstate events (browser back/forward)
    window.addEventListener('popstate', handleRouteChange);
    
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, [theme, adminTheme]);

  return (
    <ThemeContext.Provider value={{ 
      theme, 
      setTheme, 
      toggleTheme,
      adminTheme, 
      setAdminTheme,
      toggleAdminTheme
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): Pick<ThemeContextType, 'theme' | 'setTheme' | 'toggleTheme'> => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return { 
    theme: context.theme, 
    setTheme: context.setTheme,
    toggleTheme: context.toggleTheme
  };
};

// Convenience hook for admin components to only access admin theme
export const useAdminTheme = (): Pick<ThemeContextType, 'adminTheme' | 'setAdminTheme' | 'toggleAdminTheme'> => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useAdminTheme must be used within a ThemeProvider');
  }
  return { 
    adminTheme: context.adminTheme, 
    setAdminTheme: context.setAdminTheme,
    toggleAdminTheme: context.toggleAdminTheme
  };
};
