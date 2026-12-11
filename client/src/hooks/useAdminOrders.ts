import { useCallback, useEffect, useState } from 'react';
import { adminService } from '../services/adminService';
import type { OrderStatus, StoreOrder } from '../types/store';

interface UseAdminOrdersOptions {
  statusFilter: 'all' | OrderStatus;
  onSuccess?: (message: string) => void;
  onError?: (message: string) => void;
}

interface UseAdminOrdersResult {
  orders: StoreOrder[];
  loading: boolean;
  error: string | null;
  updatingId: string | null;
  reload: () => Promise<void>;
  updateOrderStatus: (orderId: string, nextStatus: OrderStatus) => Promise<void>;
}

/**
 * Fetches and manages admin order fulfillment list and status updates.
 */
export function useAdminOrders({
  statusFilter,
  onSuccess,
  onError,
}: UseAdminOrdersOptions): UseAdminOrdersResult {
  const [orders, setOrders] = useState<StoreOrder[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const loadOrders = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params: { page: number; limit: number; status?: string } = { page: 1, limit: 50 };
      if (statusFilter !== 'all') params.status = statusFilter;
      const data = await adminService.getOrders(params);
      setOrders(data.orders || []);
    } catch (err) {
      const msg = err instanceof Error ? err.message : (err as { message?: string })?.message;
      setError(msg || 'Failed to load orders.');
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    void loadOrders();
  }, [loadOrders]);

  const updateOrderStatus = useCallback(
    async (orderId: string, nextStatus: OrderStatus) => {
      if (updatingId) return;
      setUpdatingId(orderId);
      try {
        const data = await adminService.updateOrderStatus(orderId, nextStatus);
        setOrders((prev) =>
          prev.map((o) =>
            o._id === orderId ? { ...o, orderStatus: data.order.orderStatus } : o
          )
        );
        onSuccess?.(`Order ${orderId} updated to ${nextStatus}`);
      } catch (err) {
        const msg = err instanceof Error ? err.message : (err as { message?: string })?.message;
        onError?.(msg || 'Failed to update order status');
      } finally {
        setUpdatingId(null);
      }
    },
    [updatingId, onSuccess, onError]
  );

  return { orders, loading, error, updatingId, reload: loadOrders, updateOrderStatus };
}
