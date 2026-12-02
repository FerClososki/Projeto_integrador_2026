import React, { useContext } from 'react';
import { FlatList, StyleSheet, Text, View, Pressable, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ProductCard } from '../components/ProductCard';
import { ThemeToggle } from '../components/ThemeToggle';
import { CartContext } from '../context/CartContext';
import { promotionProducts } from '../data/promotions';
import { useThemeStyles } from '../context/ThemeContext';
import { ThemeColors } from '../theme/colors';
import { spacing } from '../theme/spacing';

export function PromotionsScreen() {
  const { colors, styles } = useThemeStyles(createStyles);
  const { items } = useContext(CartContext);
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);
  const { width } = useWindowDimensions();
  const columns = width >= 768 ? 3 : width < 350 ? 1 : 2;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel="Voltar" style={styles.headerButton} onPress={() => router.canGoBack() ? router.back() : router.replace('/Home')}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Ofertas especiais</Text>
        <View style={styles.headerActions}>
        <ThemeToggle />
        <Pressable accessibilityRole="button" accessibilityLabel={`Abrir sacola, ${totalItems} ${totalItems === 1 ? 'item' : 'itens'}`} style={styles.headerButton} onPress={() => router.navigate('/Cart')}>
          <Ionicons name="bag-handle-outline" size={24} color={colors.primary} />
          {totalItems > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{totalItems}</Text>
            </View>
          )}
        </Pressable>
        </View>
      </View>
      <FlatList
        key={columns}
        data={promotionProducts}
        numColumns={columns}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View>
            <View style={styles.hero}>
              <Text style={styles.eyebrow}>DIVERSÃO PARA TODOS</Text>
              <Text style={styles.discount}>40% OFF</Text>
              <Text style={styles.heroTitle}>Novas descobertas, mais economia</Text>
              <Text style={styles.heroText}>Brinquedos para aprender, imaginar e se divertir, com 40% de desconto em todos os itens abaixo. O valor já está aplicado, sem cupom.</Text>
            </View>
            <Text style={styles.sectionTitle}>{promotionProducts.length} novidades para explorar</Text>
            <Text style={styles.note}>Uma seleção exclusiva desta página para todas as crianças.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={{ width: `${100 / columns}%` }}>
            <Text style={styles.badge}>40% OFF · Exclusivo</Text>
            <ProductCard product={item} onPress={() => router.push({ pathname: '/ProductDetails', params: { productId: item.id } })} />
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.sm, backgroundColor: colors.surface },
  headerButton: { padding: 12, minWidth: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: colors.text, flex: 1, textAlign: 'center' },
  headerActions: { flexDirection: 'row', alignItems: 'center', flexShrink: 0 },
  cartBadge: { position: 'absolute', top: 2, right: 2, backgroundColor: colors.error, borderRadius: 10, minWidth: 20, height: 20, paddingHorizontal: 4, alignItems: 'center', justifyContent: 'center' },
  cartBadgeText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },
  list: { padding: spacing.sm, paddingBottom: spacing.xl, maxWidth: 1000, width: '100%', alignSelf: 'center' },
  hero: { margin: spacing.xs, padding: spacing.lg, borderRadius: spacing.borderRadius.lg, backgroundColor: colors.primary },
  eyebrow: { color: '#FFF', fontSize: 12, fontWeight: 'bold', letterSpacing: 1 },
  discount: { color: colors.secondary, fontSize: 44, fontWeight: 'bold', marginVertical: spacing.sm },
  heroTitle: { color: '#FFF', fontSize: 22, fontWeight: 'bold', marginBottom: spacing.sm },
  heroText: { color: '#FFF', fontSize: 15, lineHeight: 23 },
  sectionTitle: { color: colors.text, fontSize: 20, fontWeight: 'bold', marginHorizontal: spacing.xs, marginTop: spacing.lg },
  note: { color: colors.textLight, fontSize: 12, margin: spacing.xs, marginBottom: spacing.md },
  badge: { color: colors.onSecondary, backgroundColor: colors.secondary, fontWeight: 'bold', fontSize: 12, alignSelf: 'flex-start', marginHorizontal: spacing.xs, paddingHorizontal: 10, paddingVertical: 5, borderRadius: spacing.borderRadius.pill },
});
