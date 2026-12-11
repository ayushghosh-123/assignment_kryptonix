import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import type { AppContextValue } from '../types/vite-env';

/**
 * Accesses the global store application context (auth, cart, toast, drawer state).
 */
export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }
  return ctx as AppContextValue;
}
