import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ThemeMode } from '../types';
import { soundManager } from '../utils/SoundManager';

interface ThemeContextType {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  cycleTheme: () => void;
  isStarkBooting: boolean;
  setIsStarkBooting: (booting: boolean) => void;
  isSpiderBooting: boolean;
  setIsSpiderBooting: (booting: boolean) => void;
  isSymbioteActive: boolean;
  setIsSymbioteActive: (active: boolean) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('thulasiram-active-theme-v2') as ThemeMode;
    if (
      saved === 'spider-verse' ||
      saved === 'gotham-night' ||
      saved === 'iron-man' ||
      saved === 'gotham-day' ||
      saved === 'batcomputer'
    ) {
      return saved;
    }
    return 'spider-verse';
  });

  const [isStarkBooting, setIsStarkBooting] = useState<boolean>(false);
  const [isSpiderBooting, setIsSpiderBooting] = useState<boolean>(false);
  const [isSymbioteActive, setIsSymbioteActive] = useState<boolean>(false);

  const setTheme = (newTheme: ThemeMode) => {
    if (newTheme === 'iron-man' && theme !== 'iron-man') {
      setIsStarkBooting(true);
      soundManager.playBatSignal();
    } else if (newTheme === 'spider-verse' && theme !== 'spider-verse') {
      const seenIntro = sessionStorage.getItem('spiderverse-intro-seen') === 'true';
      if (!seenIntro) {
        setIsSpiderBooting(true);
      }
      soundManager.playBatSignal();
    } else {
      soundManager.playClick();
    }
    if (newTheme !== 'spider-verse') {
      setIsSymbioteActive(false);
    }
    setThemeState(newTheme);
    localStorage.setItem('thulasiram-active-theme-v2', newTheme);
  };

  const cycleTheme = () => {
    if (theme === 'gotham-night') setTheme('iron-man');
    else if (theme === 'iron-man') setTheme('spider-verse');
    else if (theme === 'spider-verse') setTheme('gotham-day');
    else if (theme === 'gotham-day') setTheme('batcomputer');
    else setTheme('gotham-night');
  };

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove(
      'theme-night',
      'theme-ironman',
      'theme-spiderverse',
      'theme-day',
      'theme-matrix',
      'dark',
      'light',
      'symbiote-active'
    );

    if (theme === 'gotham-night') {
      root.classList.add('dark', 'theme-night');
      root.setAttribute('data-theme', 'gotham-night');
    } else if (theme === 'iron-man') {
      root.classList.add('dark', 'theme-ironman');
      root.setAttribute('data-theme', 'iron-man');
    } else if (theme === 'spider-verse') {
      root.classList.add('dark', 'theme-spiderverse');
      if (isSymbioteActive) root.classList.add('symbiote-active');
      root.setAttribute('data-theme', 'spider-verse');
    } else if (theme === 'gotham-day') {
      root.classList.add('light', 'theme-day');
      root.setAttribute('data-theme', 'gotham-day');
    } else if (theme === 'batcomputer') {
      root.classList.add('dark', 'theme-matrix');
      root.setAttribute('data-theme', 'batcomputer');
    }
  }, [theme, isSymbioteActive]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        cycleTheme,
        isStarkBooting,
        setIsStarkBooting,
        isSpiderBooting,
        setIsSpiderBooting,
        isSymbioteActive,
        setIsSymbioteActive,
      }}
    >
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
