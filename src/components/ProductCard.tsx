import React, { useContext } from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Product } from '../types';
import { FavoritesContext } from '../context/FavoritesContext';
import { CartContext } from '../context/CartContext';
import { useThemeStyles } from '../context/ThemeContext';
import { ThemeColors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';
import { formatCurrency } from '../utils/currency';

interface Props {
  product: Product;
  onPress: () => void;
  variant?: 'horizontal' | 'grid';
}

export function ProductCard({ product, onPress, variant = 'grid' }: Props) {
  const { colors, styles } = useThemeStyles(createStyles);
  const { isFavorite, toggleFavorite } = useContext(FavoritesContext);
  const { addToCart } = useContext(CartContext);
  const favorite = isFavorite(product.id);

  return (
    <Pressable 
      style={[
        styles.card, 
        variant === 'horizontal' ? { width: 160, marginRight: spacing.md } : { flexGrow: 1, flexShrink: 0, margin: spacing.xs }
      ]} 
      onPress={onPress}
    >
      <View style={styles.imageContainer}>
        <Image source={product.image} style={styles.image} resizeMode="contain" />
        <Pressable accessibilityRole="button" accessibilityLabel={favorite ? "Remover dos favoritos" : "Adicionar aos favoritos"} style={styles.favoriteButton} onPress={event => { event.stopPropagation(); toggleFavorite(product); }}>
          <Ionicons 
            name={favorite ? 'heart' : 'heart-outline'} 
            size={18} 
            color={favorite ? colors.error : colors.textLight} 
          />
        </Pressable>
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
        
        {typeof product.originalPrice === 'number' && product.originalPrice > product.price && (
          <Text style={styles.originalPrice}>{formatCurrency(product.originalPrice)}</Text>
        )}
        
        <View style={styles.priceRow}>
          <Text style={styles.price}>{formatCurrency(product.price)}</Text>
          <Pressable accessibilityRole="button" accessibilityLabel="Adicionar à sacola" style={styles.addButton} onPress={event => { event.stopPropagation(); addToCart(product); }}>
            <Ionicons name="add" size={20} color="#FFF" />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: spacing.borderRadius.lg,
    padding: spacing.sm,
    marginBottom: spacing.md,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    aspectRatio: 1,
    marginBottom: spacing.sm,
    padding: spacing.sm,
    borderRadius: spacing.borderRadius.md,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  image: { width: '100%', height: '100%' },
  favoriteButton: { position: 'absolute', top: 8, right: 8, backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: 15, padding: 4 },
  info: { flexGrow: 1, flexShrink: 0, justifyContent: 'space-between' },
  name: { fontSize: typography.sizes.sm, fontWeight: '500', color: colors.text, minHeight: 36 },
  originalPrice: { fontSize: typography.sizes.xs, color: colors.textLight, textDecorationLine: 'line-through' },
  priceRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: spacing.xs, marginTop: spacing.xs, flexShrink: 0 },
  price: { fontSize: typography.sizes.md, fontWeight: 'bold', color: colors.primary, flexShrink: 0 },
  addButton: { backgroundColor: colors.primary, borderRadius: 15, padding: 6, flexShrink: 0 },
});
