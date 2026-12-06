import api from './api';
import type { ShippingAddress, StoreOrder, StorePayment } from '../types/store';

export const orderService = {
  checkout: (shippingAddress: ShippingAddress) =>
    api.post<{
      razorpayOrder: {
        id: string;
        keyId: string;
        amount: number;
        currency: string;
      };
    }>('/orders/checkout', { shippingAddress }),
  verifyPayment: (payload: {
    razorpayOrderId: string;
    razorpayPaymentId: string;
    razorpaySignature: string;
  }) =>
    api.post<{ order: StoreOrder; payment: StorePayment }>('/orders/verify-payment', payload),
  failPayment: (payload: { razorpayOrderId: string; reason?: string }) =>
    api.post<{ success?: boolean }>('/orders/fail-payment', payload),
  getMyOrders: (params?: { page?: number; limit?: number }) =>
    api.get<{ orders: StoreOrder[] }>('/orders/my-orders', { params }),
  getOrderById: (id: string) =>
    api.get<{ order: StoreOrder; payment?: StorePayment }>(`/orders/${id}`),
};
