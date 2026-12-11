/// <reference types="vite/client" />

import type { Dispatch, SetStateAction } from 'react';
import type {
  ConfirmedOrderState,
  StoreCart,
  StoreProduct,
  StoreUser,
  ToastMessage,
} from './store';

export interface RazorpaySuccessResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export interface RazorpayFailureResponse {
  error?: {
    description?: string;
    code?: string;
  };
}

export interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  theme?: {
    color?: string;
  };
  handler: (response: RazorpaySuccessResponse) => void | Promise<void>;
  modal?: {
    ondismiss?: () => void | Promise<void>;
  };
}

export interface RazorpayInstance {
  open: () => void;
  on: (event: string, callback: (resp: RazorpayFailureResponse) => void) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

export interface AppContextValue {
  user: StoreUser | null;
  setUser: Dispatch<SetStateAction<StoreUser | null>>;
  authLoading: boolean;
  cart: StoreCart;
  setCart: Dispatch<SetStateAction<StoreCart>>;
  cartLoading: boolean;
  cartMutating: boolean;
  cartTotalItems: number;
  cartSubtotal: number;
  lastConfirmedOrder: ConfirmedOrderState | null;
  setLastConfirmedOrder: Dispatch<SetStateAction<ConfirmedOrderState | null>>;
  cartDrawerOpen: boolean;
  setCartDrawerOpen: Dispatch<SetStateAction<boolean>>;
  loggingOut: boolean;
  toast: ToastMessage | null;
  showToast: (message: string, type?: 'success' | 'error') => void;
  login: (
    credentials: { email: string; password: string },
    pendingProduct?: StoreProduct | null
  ) => Promise<StoreUser>;
  register: (
    payload: {
      name: string;
      email: string;
      password: string;
      role?: 'customer' | 'admin';
      adminAuthCode?: string;
    },
    pendingProduct?: StoreProduct | null
  ) => Promise<StoreUser>;
  logout: () => Promise<void>;
  refreshCart: () => Promise<void>;
  addToCart: (product: StoreProduct, quantity?: number) => Promise<boolean>;
  updateCartQuantity: (productId: string, quantity: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
}

declare module '../context/AppContext' {
  import type { Context, ReactNode } from 'react';
  export const AppContext: Context<AppContextValue | null>;
  export function AppProvider(props: { children: ReactNode }): JSX.Element;
}
