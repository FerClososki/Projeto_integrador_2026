import { Coupon } from '../types';

export const coupons: Coupon[] = [
  {
    code: 'FRETEGRATIS',
    freeShipping: true,
    minimumSubtotal: 100,
    description: 'Frete grátis a partir de R$ 100,00 em produtos',
  },
  {
    code: 'BRINCAR5',
    discountPercentage: 5,
    description: '5% de desconto nos produtos. Um cupom por pedido.',
  }
];
