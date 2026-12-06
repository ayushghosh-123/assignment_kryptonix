import api from './api';
import type { StoreCart } from '../types/store';

interface CartResponse {
  cart: StoreCart;
}

export const cartService = {
  getCart: () => api.get<CartResponse>('/cart'),
  addToCart: (productId: string, quantity = 1) =>
    api.post<CartResponse>('/cart', { productId, quantity }),
  updateCartItem: (productId: string, quantity: number) =>
    api.patch<CartResponse>(`/cart/${productId}`, { quantity }),
  removeCartItem: (productId: string) => api.delete<CartResponse>(`/cart/${productId}`),
  clearCart: () => api.delete<CartResponse>('/cart'),
};
