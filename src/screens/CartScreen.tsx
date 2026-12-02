import { ScreenHeader } from '../components/ScreenHeader';
import React, { useContext } from 'react';
import { View, Text, StyleSheet, FlatList, Image, Pressable, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CartContext } from '../context/CartContext';
import { PrimaryButton } from '../components/PrimaryButton';
import { useThemeStyles } from '../context/ThemeContext';
import { ThemeColors } from '../theme/colors';
import { formatCurrency } from '../utils/currency';

export function CartScreen({ navigation }: any) {
  const { colors, styles } = useThemeStyles(createStyles);
  const { items, updateQuantity, removeFromCart, subtotal, shipping, coupon, couponDiscount, pixDiscount, total } = useContext(CartContext);

  // Confirmação de exclusão
  const handleRemoveItem = (productId: string, productName: string) => {
    Alert.alert(
      'Remover item',
      `Deseja realmente excluir "${productName}" da sua sacola?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Excluir', style: 'destructive', onPress: () => removeFromCart(productId) }
      ]
    );
  };

  // Aumenta a quantidade com limite de 5
  const handleIncreaseQuantity = (productId: string, currentQuantity: number) => {
    if (currentQuantity >= 5) {
      Alert.alert('Limite atingido', 'Você só pode adicionar até 5 unidades do mesmo produto.');
      return;
    }
    updateQuantity(productId, currentQuantity + 1);
  };

  if (items.length === 0) {
    return (
      <View style={styles.container}>
        <ScreenHeader title="Minha Sacola" backLabel="Voltar ao Início" onBack={() => navigation.navigate('Home')} />
        <View style={styles.emptyContainer}>
        <Ionicons name="bag-handle-outline" size={80} color={colors.primaryLight} />
        <Text style={styles.emptyTitle}>Sua sacola está vazia</Text>
        <Text style={styles.emptySubtitle}>Que tal adicionar alguns brinquedos mágicos?</Text>
        <PrimaryButton title="Explorar Brinquedos" onPress={() => navigation.navigate('Home')} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScreenHeader title="Minha Sacola" backLabel="Voltar ao Início" onBack={() => navigation.navigate('Home')} />

      <FlatList
        data={items}
        keyExtractor={(item) => item.product.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.cartItem}>
            <Image source={item.product.image} style={styles.itemImage} />
            <View style={styles.itemDetails}>
              <Text style={styles.itemName} numberOfLines={2}>{item.product.name}</Text>
              
              {/* Multiplicando o preço pela quantidade */}
              <Text style={styles.itemPrice}>
                {formatCurrency(item.product.price * item.quantity)}
              </Text>
              
              <View style={styles.quantityContainer}>
                <Pressable onPress={() => updateQuantity(item.product.id, item.quantity - 1)}>
                  <Ionicons name="remove-circle-outline" size={26} color={colors.primary} />
                </Pressable>
                <Text style={styles.quantityText}>{item.quantity}</Text>
                <Pressable onPress={() => handleIncreaseQuantity(item.product.id, item.quantity)}>
                  <Ionicons name="add-circle-outline" size={26} color={item.quantity >= 5 ? colors.textLight : colors.primary} />
                </Pressable>
                
                {/* Lixeira com confirmação */}
                <Pressable 
                  onPress={() => handleRemoveItem(item.product.id, item.product.name)} 
                  style={{ marginLeft: 'auto' }}
                >
                  <Ionicons name="trash-outline" size={24} color={colors.error} />
                </Pressable>
              </View>
            </View>
          </View>
        )}
      />

      <View style={styles.footer}>
        <View style={styles.row}><Text style={{ color: colors.text }}>Subtotal</Text><Text style={{ color: colors.text }}>{formatCurrency(subtotal)}</Text></View>
        <View style={styles.row}><Text style={{ color: colors.text }}>Frete</Text><Text style={{ color: colors.text }}>{formatCurrency(shipping)}</Text></View>
        {couponDiscount > 0 && <View style={styles.row}><Text style={{ color: colors.text }}>Cupom {coupon?.code}</Text><Text style={{ color: colors.text }}>- {formatCurrency(couponDiscount)}</Text></View>}
        {pixDiscount > 0 && <View style={styles.row}><Text style={{ color: colors.text }}>Desconto no Pix</Text><Text style={{ color: colors.text }}>- {formatCurrency(pixDiscount)}</Text></View>}
        <View style={[styles.row, styles.totalRow]}>
          <Text style={styles.totalText}>Total no Pix</Text>
          <Text style={styles.totalText}>{formatCurrency(total)}</Text>
        </View>
        <PrimaryButton title="Finalizar Compra" onPress={() => navigation.navigate('Checkout')} />
      </View>
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  list: { padding: 15 },
  cartItem: { flexDirection: 'row', backgroundColor: colors.surface, padding: 10, borderRadius: 10, marginBottom: 10 },
  itemImage: { width: 80, height: 80, borderRadius: 8, backgroundColor: colors.primaryLight },
  itemDetails: { flex: 1, marginLeft: 10, justifyContent: 'space-between' },
  itemName: { color: colors.text, fontSize: 14, fontWeight: '500' },
  itemPrice: { fontSize: 16, fontWeight: 'bold', color: colors.primary },
  quantityContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  quantityText: { color: colors.text, marginHorizontal: 10, fontSize: 16, fontWeight: 'bold' },
  footer: { backgroundColor: colors.surface, padding: 15, borderTopWidth: 1, borderTopColor: colors.border },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  totalRow: { marginTop: 10, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 10 },
  totalText: { color: colors.text, fontSize: 18, fontWeight: 'bold' },
  emptyContainer: { flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center', padding: 20 },
  emptyTitle: { color: colors.text, fontSize: 20, fontWeight: 'bold', marginTop: 10 },
  emptySubtitle: { color: colors.textLight, marginBottom: 20, textAlign: 'center' },
});
