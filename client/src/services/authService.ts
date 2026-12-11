import api from './api';
import type { StoreUser, UserRole } from '../types/store';

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
  adminAuthCode?: string;
}

export interface AuthResponse {
  success?: boolean;
  user: StoreUser;
  message?: string;
}

export const authService = {
  register: (payload: RegisterPayload) =>
    api.post<AuthResponse>('/auth/register', payload),
  login: (payload: { email: string; password: string }) =>
    api.post<AuthResponse>('/auth/login', payload),
  logout: () => api.post<{ success?: boolean; message?: string }>('/auth/logout'),
  getMe: () => api.get<AuthResponse>('/auth/me', { skipAuthRedirect: true, timeout: 4000 }),
};
