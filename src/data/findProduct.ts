import { products } from './products';
import { promotionProducts } from './promotions';

// Details can resolve either selection without exposing offers in the catalog.
export function findProductById(productId: string) {
  return products.find(product => product.id === productId)
    ?? promotionProducts.find(product => product.id === productId);
}
