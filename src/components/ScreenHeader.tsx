import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStyles } from '../context/ThemeContext';
import { ThemeColors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

interface Props {
  title: string;
  onBack?: () => void;
  showBackButton?: boolean;
  backLabel?: string;
  rightAction?: React.ReactNode;
}

export function ScreenHeader({ title, onBack, showBackButton = true, backLabel = 'Voltar', rightAction }: Props) {
  const { colors, styles } = useThemeStyles(createStyles);
  return (
    <View style={styles.container}>
      {showBackButton && onBack ? (
        <Pressable accessibilityRole="button" accessibilityLabel={backLabel} style={styles.backButton} onPress={onBack}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </Pressable>
      ) : (
        <View style={{ width: 48 }} />
      )}
      <Text style={styles.title}>{title}</Text>
      <View style={{ width: 48 }}>{rightAction}</View>
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    width: 48,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: typography.sizes.lg,
    fontWeight: 'bold',
    color: colors.text,
  },
});
