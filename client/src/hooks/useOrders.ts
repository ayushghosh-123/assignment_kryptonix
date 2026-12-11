import { useCallback, useEffect, useState } from 'react';
import { orderService } from '../services/orderService';
import type { StoreOrder } from '../types/store';

interface UseOrdersResult {
  orders: StoreOrder[];
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
}

/**
 * Fetches the authenticated customer's order history.
 */
export function useOrders(enabled: boolean, limit = 20): UseOrdersResult {
  const [orders, setOrders] = useState<StoreOrder[]>([]);
  const [loading, setLoading] = useState<boolean>(enabled);
  const [error, setError] = useState<string | null>(null);

  const loadOrders = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await orderService.getMyOrders({ page: 1, limit });
      setOrders(data.orders || []);
    } catch (err) {
      const msg = err instanceof Error ? err.message : (err as { message?: string })?.message;
      setError(msg || 'Unable to fetch order history.');
    } finally {
      setLoading(false);
    }
  }, [limit]);

  useEffect(() => {
    if (enabled) {
      void loadOrders();
    } else {
      setLoading(false);
    }
  }, [enabled, loadOrders]);

  return { orders, loading, error, reload: loadOrders };
}
