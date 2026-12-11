import { useCallback, useEffect, useState } from 'react';
import { adminService } from '../services/adminService';
import type { DashboardStats, StoreOrder } from '../types/store';

const INITIAL_STATS: DashboardStats = {
  totalRevenue: 0,
  totalOrders: 0,
  totalProducts: 0,
  pendingOrders: 0,
};

interface UseAdminDashboardResult {
  stats: DashboardStats;
  recentOrders: StoreOrder[];
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
}

/**
 * Fetches admin dashboard KPI stats and the 5 most recent orders.
 */
export function useAdminDashboard(): UseAdminDashboardResult {
  const [stats, setStats] = useState<DashboardStats>(INITIAL_STATS);
  const [recentOrders, setRecentOrders] = useState<StoreOrder[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [statsRes, ordersRes] = await Promise.all([
        adminService.getDashboardStats(),
        adminService.getOrders({ page: 1, limit: 5 }),
      ]);
      setStats(statsRes.stats || INITIAL_STATS);
      setRecentOrders(ordersRes.orders || []);
    } catch (err) {
      const msg = err instanceof Error ? err.message : (err as { message?: string })?.message;
      setError(msg || 'Failed to load dashboard metrics.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  return { stats, recentOrders, loading, error, reload: loadDashboard };
}
