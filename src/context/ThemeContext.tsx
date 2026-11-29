import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ThemeMode } from '../types';
import { soundManager } from '../utils/SoundManager';

interface ThemeContextType {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  cycleTheme: () => void;
  isStarkBooting: boolean;
  setIsStarkBooting: (booting: boolean) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('thulasiram-active-theme') as ThemeMode;
    if (saved === 'gotham-night' || saved === 'iron-man' || saved === 'gotham-day' || saved === 'batcomputer') {
      return saved;
    }
    return 'gotham-night';
  });

  const [isStarkBooting, setIsStarkBooting] = useState<boolean>(false);

  const setTheme = (newTheme: ThemeMode) => {
    if (newTheme === 'iron-man' && theme !== 'iron-man') {
      setIsStarkBooting(true);
      soundManager.playBatSignal(); // or Stark activation sound
    } else {
      soundManager.playClick();
    }
    setThemeState(newTheme);
    localStorage.setItem('thulasiram-active-theme', newTheme);
  };

  const cycleTheme = () => {
    if (theme === 'gotham-night') setTheme('iron-man');
    else if (theme === 'iron-man') setTheme('gotham-day');
    else if (theme === 'gotham-day') setTheme('batcomputer');
    else setTheme('gotham-night');
  };

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-night', 'theme-ironman', 'theme-day', 'theme-matrix', 'dark', 'light');

    if (theme === 'gotham-night') {
      root.classList.add('dark', 'theme-night');
      root.setAttribute('data-theme', 'gotham-night');
    } else if (theme === 'iron-man') {
      root.classList.add('dark', 'theme-ironman');
      root.setAttribute('data-theme', 'iron-man');
    } else if (theme === 'gotham-day') {
      root.classList.add('light', 'theme-day');
      root.setAttribute('data-theme', 'gotham-day');
    } else if (theme === 'batcomputer') {
      root.classList.add('dark', 'theme-matrix');
      root.setAttribute('data-theme', 'batcomputer');
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, cycleTheme, isStarkBooting, setIsStarkBooting }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
