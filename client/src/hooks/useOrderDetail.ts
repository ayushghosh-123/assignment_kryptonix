import { useCallback, useEffect, useState } from 'react';
import { orderService } from '../services/orderService';
import type { StoreOrder, StorePayment } from '../types/store';

interface UseOrderDetailResult {
  order: StoreOrder | null;
  payment: StorePayment | null;
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
}

/**
 * Fetches a single order and its associated payment record by order ID.
 */
export function useOrderDetail(orderId?: string): UseOrderDetailResult {
  const [order, setOrder] = useState<StoreOrder | null>(null);
  const [payment, setPayment] = useState<StorePayment | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadOrder = useCallback(async () => {
    if (!orderId) return;
    setLoading(true);
    setError(null);
    try {
      const data = await orderService.getOrderById(orderId);
      setOrder(data.order);
      setPayment(data.payment || null);
    } catch (err) {
      const status = (err as { status?: number })?.status;
      if (status === 404) {
        setOrder(null);
      } else {
        const msg = err instanceof Error ? err.message : (err as { message?: string })?.message;
        setError(msg || 'Unable to load order details.');
      }
    } finally {
      setLoading(false);
    }
  }, [orderId]);

  useEffect(() => {
    void loadOrder();
  }, [loadOrder]);

  return { order, payment, loading, error, reload: loadOrder };
}
