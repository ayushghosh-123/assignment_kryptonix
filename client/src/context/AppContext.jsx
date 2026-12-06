import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { setUnauthorizedHandler } from '../services/api';
import { authService } from '../services/authService';
import { cartService } from '../services/cartService';

const AppContext = createContext(null);

const EMPTY_CART = { items: [], totalItems: 0, subtotal: 0 };
const AUTH_HINT_KEY = 'pattern_auth_hint';

const hasAuthHint = () => {
  try {
    return window.localStorage.getItem(AUTH_HINT_KEY) === '1';
  } catch {
    return false;
  }
};

const setAuthHint = (active) => {
  try {
    if (active) {
      window.localStorage.setItem(AUTH_HINT_KEY, '1');
    } else {
      window.localStorage.removeItem(AUTH_HINT_KEY);
    }
  } catch {
    // ignore storage errors in restricted contexts
  }
};

const isGuestEntryPath = () => {
  if (typeof window === 'undefined') return true;
  const path = window.location.pathname;
  return path === '/' || path === '/login' || path === '/register';
};

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(() => hasAuthHint() || !isGuestEntryPath());
  const [cart, setCart] = useState(EMPTY_CART);
  const [cartLoading, setCartLoading] = useState(false);
  const [cartMutating, setCartMutating] = useState(false);
  const [lastConfirmedOrder, setLastConfirmedOrder] = useState(null);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToast({ message, type, id });
    setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 3500);
  }, []);

  const refreshCart = useCallback(async () => {
    setCartLoading(true);
    try {
      const data = await cartService.getCart();
      setCart(data.cart || EMPTY_CART);
    } catch {
      setCart(EMPTY_CART);
    } finally {
      setCartLoading(false);
    }
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      setAuthHint(false);
      setUser(null);
      setCart(EMPTY_CART);
      showToast('Session expired. Please sign in again.', 'error');
    });
  }, [showToast]);

  useEffect(() => {
    let active = true;
    const initSession = async () => {
      try {
        const data = await authService.getMe();
        if (!active) return;
        const resolvedUser = data.user || null;
        setAuthHint(Boolean(resolvedUser));
        setUser(resolvedUser);
        if (resolvedUser) {
          // Fetch cart asynchronously so route rendering is never blocked behind cart hydration.
          void refreshCart();
        }
      } catch {
        setAuthHint(false);
        if (active) {
          setUser(null);
          setCart(EMPTY_CART);
        }
      } finally {
        if (active) setAuthLoading(false);
      }
    };
    initSession();
    return () => {
      active = false;
    };
  }, [refreshCart]);

  const addItemWithAuth = useCallback(async (product, quantity = 1) => {
    const productId = product._id || product.id;
    const data = await cartService.addToCart(productId, quantity);
    setCart(data.cart || EMPTY_CART);
    showToast(`Added "${product.name}" to cart`);
    return true;
  }, [showToast]);

  const login = async (credentials, pendingProduct = null) => {
    const data = await authService.login(credentials);
    setAuthHint(true);
    setUser(data.user);
    if (pendingProduct) {
      try {
        await addItemWithAuth(pendingProduct, 1);
      } catch {
        void refreshCart();
      }
    } else {
      void refreshCart();
    }
    showToast(`Welcome back, ${data.user.name}`);
    return data.user;
  };

  const register = async (payload, pendingProduct = null) => {
    const data = await authService.register(payload);
    setAuthHint(true);
    setUser(data.user);
    if (pendingProduct) {
      try {
        await addItemWithAuth(pendingProduct, 1);
      } catch {
        setCart(EMPTY_CART);
      }
    } else {
      setCart(EMPTY_CART);
    }
    showToast('Account created successfully');
    return data.user;
  };

  const logout = async () => {
    setLoggingOut(true);
    try {
      await authService.logout();
    } finally {
      setAuthHint(false);
      setUser(null);
      setCart(EMPTY_CART);
      setLastConfirmedOrder(null);
      setCartDrawerOpen(false);
      showToast('Signed out');
      setTimeout(() => setLoggingOut(false), 100);
    }
  };

  const addToCart = async (product, quantity = 1) => {
    if (!user) {
      showToast('Please sign in to continue shopping.', 'error');
      return false;
    }
    if (cartMutating) return false;
    setCartMutating(true);
    try {
      return await addItemWithAuth(product, quantity);
    } catch (err) {
      showToast(err.message || 'Unable to add item to cart', 'error');
      return false;
    } finally {
      setCartMutating(false);
    }
  };

  const updateCartQuantity = async (productId, quantity) => {
    if (!user || cartMutating) return;
    setCartMutating(true);
    try {
      const data = await cartService.updateCartItem(productId, quantity);
      setCart(data.cart || EMPTY_CART);
    } catch (err) {
      showToast(err.message || 'Failed to update quantity', 'error');
    } finally {
      setCartMutating(false);
    }
  };

  const removeFromCart = async (productId) => {
    if (!user || cartMutating) return;
    setCartMutating(true);
    try {
      const data = await cartService.removeCartItem(productId);
      setCart(data.cart || EMPTY_CART);
      showToast('Item removed from cart');
    } catch (err) {
      showToast(err.message || 'Failed to remove item', 'error');
    } finally {
      setCartMutating(false);
    }
  };

  const clearCart = async () => {
    if (!user || cartMutating) return;
    setCartMutating(true);
    try {
      const data = await cartService.clearCart();
      setCart(data.cart || EMPTY_CART);
      showToast('Cart cleared');
    } catch (err) {
      showToast(err.message || 'Failed to clear cart', 'error');
    } finally {
      setCartMutating(false);
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        authLoading,
        cart,
        setCart,
        cartLoading,
        cartMutating,
        cartTotalItems: cart.totalItems || 0,
        cartSubtotal: cart.subtotal || 0,
        lastConfirmedOrder,
        setLastConfirmedOrder,
        cartDrawerOpen,
        setCartDrawerOpen,
        loggingOut,
        toast,
        showToast,
        login,
        register,
        logout,
        refreshCart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
