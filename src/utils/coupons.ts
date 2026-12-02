import { coupons } from '../data/coupons';
import { Coupon } from '../types';
import { formatCurrency } from './currency';

export function getCouponError(coupon: Coupon, subtotal: number): string | null {
  const minimum = coupon.minimumSubtotal ?? 0;
  if (Math.round(subtotal * 100) < Math.round(minimum * 100)) {
    return `O cupom ${coupon.code} exige pelo menos ${formatCurrency(minimum)} em produtos (sem contar o frete).`;
  }
  if (subtotal <= 0) return 'Adicione produtos à sacola antes de aplicar um cupom.';
  return null;
}

export function findCoupon(code: string): Coupon | undefined {
  return coupons.find(coupon => coupon.code === code.trim().toUpperCase());
}

export function calculateCouponDiscount(coupon: Coupon | null, subtotal: number): number {
  if (!coupon || getCouponError(coupon, subtotal)) return 0;
  return Math.min(subtotal, Math.round(subtotal * (coupon.discountPercentage ?? 0)) / 100);
}
