import api from './api';
import type { DashboardStats, StoreOrder } from '../types/store';

export const adminService = {
  getOrders: (params?: { page?: number; limit?: number; status?: string }) =>
    api.get<{ orders: StoreOrder[] }>('/admin/orders', { params }),
  updateOrderStatus: (orderId: string, orderStatus: string) =>
    api.patch<{ order: StoreOrder }>(`/admin/orders/${orderId}/status`, { orderStatus }),
  getDashboardStats: () => api.get<{ stats: DashboardStats }>('/admin/dashboard'),
};
