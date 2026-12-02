import React, { useContext } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CartContext } from '../context/CartContext';
import { useThemeStyles } from '../context/ThemeContext';
import { ThemeColors } from '../theme/colors';

export function CartHeaderButton({ onPress }: { onPress: () => void }) {
  const { colors, styles } = useThemeStyles(createStyles);
  const { items } = useContext(CartContext);
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Abrir sacola, ${totalItems} ${totalItems === 1 ? 'item' : 'itens'}`}
      onPress={onPress}
      style={styles.button}
    >
      <Ionicons name="bag-handle-outline" size={24} color={colors.primary} />
      {totalItems > 0 && (
        <View style={styles.badge}>
          <Text style={styles.count}>{totalItems}</Text>
        </View>
      )}
    </Pressable>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  button: { width: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  badge: {
    position: 'absolute', top: 0, right: 0,
    minWidth: 20, minHeight: 20, paddingHorizontal: 4,
    borderRadius: 10, backgroundColor: colors.error,
    alignItems: 'center', justifyContent: 'center',
  },
  count: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },
});
