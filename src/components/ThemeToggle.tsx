import React from 'react';
import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export function ThemeToggle() {
  const { colors, isDark, toggleTheme } = useTheme();
  return <Pressable accessibilityRole="button" accessibilityLabel={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'} onPress={toggleTheme} style={{ width: 44, height: 48, alignItems: 'center', justifyContent: 'center' }}>
    <Ionicons name={isDark ? 'sunny-outline' : 'moon-outline'} size={24} color={colors.primary} />
  </Pressable>;
}
