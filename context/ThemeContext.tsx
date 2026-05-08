import React, { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react';
import { useColorScheme } from 'react-native';
import { LightColors, DarkColors } from '../constants/theme';
import { useUserStore } from '../store/userStore';

type ThemeMode = 'light' | 'dark' | 'system';

type ColorScheme = typeof LightColors;

interface ThemeContextValue {
  mode: ThemeMode;
  isDark: boolean;
  colors: ColorScheme;
  setMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  mode: 'light',
  isDark: false,
  colors: LightColors,
  setMode: () => {},
  toggleTheme: () => {},
});

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const systemScheme = useColorScheme();
  const { profile, updateTheme } = useUserStore();
  const [mode, setModeState] = useState<ThemeMode>('light');

  useEffect(() => {
    if (profile.theme === 'dark' || profile.theme === 'light') {
      setModeState(profile.theme as ThemeMode);
    }
  }, [profile.theme]);

  const isDark =
    mode === 'dark' ||
    (mode === 'system' && systemScheme === 'dark');

  const colors = isDark ? DarkColors : LightColors;

  const setMode = useCallback(
    async (newMode: ThemeMode) => {
      setModeState(newMode);
      if (newMode !== 'system') {
        await updateTheme(newMode as 'Light' | 'Dark');
      }
    },
    [updateTheme]
  );

  const toggleTheme = useCallback(() => {
    const next = isDark ? 'light' : 'dark';
    setMode(next);
  }, [isDark, setMode]);

  return (
    <ThemeContext.Provider value={{ mode, isDark, colors, setMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme Harus Dipakai Di Dalam ThemeProvider');
  return ctx;
}

export function useColors(): ColorScheme {
  return useTheme().colors;
}