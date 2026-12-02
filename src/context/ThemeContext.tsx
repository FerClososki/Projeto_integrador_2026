import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors, darkColors, ThemeColors } from '../theme/colors';

type Mode = 'light' | 'dark';
const ThemeContext = createContext({ colors, isDark: false, toggleTheme: () => {} });
const KEY = '@ToyMania:theme';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>('light');
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(KEY).then(saved => {
      if (active && (saved === 'light' || saved === 'dark')) setMode(saved);
    }).catch(() => {}).finally(() => { if (active) setReady(true); });
    return () => { active = false; };
  }, []);
  useEffect(() => {
    if (ready) void AsyncStorage.setItem(KEY, mode).catch(() => {});
  }, [mode, ready]);
  const toggleTheme = useCallback(() => setMode(previous => previous === 'light' ? 'dark' : 'light'), []);
  const value = useMemo(() => ({ colors: mode === 'dark' ? darkColors : colors, isDark: mode === 'dark', toggleTheme }), [mode, toggleTheme]);
  if (!ready) return null;
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
export function useThemeStyles<T>(factory: (palette: ThemeColors) => T) {
  const theme = useTheme();
  const styles = useMemo(() => factory(theme.colors), [factory, theme.colors]);
  return { ...theme, styles };
}
