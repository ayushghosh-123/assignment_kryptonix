import api from './api';
import type { ShippingAddress, StoreUser } from '../types/store';

export const userService = {
  getProfile: () => api.get<{ user: StoreUser }>('/users/profile'),
  updateProfile: (payload: { name: string; addresses: ShippingAddress[] }) =>
    api.put<{ user: StoreUser }>('/users/profile', payload),
};
