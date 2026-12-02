import { CartItem } from '../types';

export const calculateSubtotal = (items: CartItem[]): number => {
  return items.reduce((acc, item) => {
    // Multiplica o preço do produto pela quantidade no carrinho
    return acc + (item.product.price * item.quantity);
  }, 0);
};

export const calculateShipping = (state: string, subtotal: number, freeShippingCoupon: boolean, zipCode = ''): number => {
  if (freeShippingCoupon && subtotal >= 100) return 0;
  const digits = zipCode.replace(/\D/g, '');
  // A faixa postal permite calcular a tarifa sem aguardar a consulta de endereço.
  // Paraná: 80000-000 a 87999-999; o CEP completo prevalece sobre uma UF antiga.
  if (/^\d{8}$/.test(digits)) return /^8[0-7]/.test(digits) ? 15.00 : 25.00;
  if (state.trim().toUpperCase() === 'PR') return 15.00;
  return 25.00;
};

export const calculatePixDiscount = (subtotal: number): number => {
  return Math.round(subtotal * 10) / 100;
};
