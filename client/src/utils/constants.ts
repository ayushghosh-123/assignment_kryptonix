import type { OrderStatus } from '../types/store';

export const PRODUCT_CATEGORIES: readonly string[] = [
  'All',
  'Electronics',
  'Footwear',
  'Apparel',
  'Accessories',
  'Home & Living',
];

export const FREE_SHIPPING_THRESHOLD = 2999;

export const ORDER_STATUS_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  pending: ['confirmed', 'cancelled'],
  confirmed: ['shipped', 'cancelled'],
  shipped: ['delivered'],
  delivered: [],
  cancelled: [],
};

export const FALLBACK_PRODUCT_IMAGE =
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80';
