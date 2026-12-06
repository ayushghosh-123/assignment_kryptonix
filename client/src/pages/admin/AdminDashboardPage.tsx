import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { formatCurrency, formatDate } from '../../utils/formatters';
import Badge, { getOrderStatusVariant } from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import ErrorState from '../../components/ui/ErrorState';
import type { DashboardStats, StoreOrder } from '../../types/store';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalRevenue: 0,
    totalOrders: 0,
    totalProducts: 0,
    pendingOrders: 0,
  });
  const [recentOrders, setRecentOrders] = useState<StoreOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [statsRes, ordersRes] = await Promise.all([
        adminService.getDashboardStats(),
        adminService.getOrders({ page: 1, limit: 5 }),
      ]);
      setStats(
        statsRes.stats || {
          totalRevenue: 0,
          totalOrders: 0,
          totalProducts: 0,
          pendingOrders: 0,
        }
      );
      setRecentOrders(ordersRes.orders || []);
    } catch (err) {
      const msg = err instanceof Error ? err.message : (err as { message?: string })?.message;
      setError(msg || 'Failed to load dashboard metrics.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#D6D4CC] border border-[#D6D4CC]">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 bg-white" />
          ))}
        </div>
        <div className="h-64 bg-white border border-[#D6D4CC]" />
      </div>
    );
  }

  if (error) {
    return <ErrorState message={error} onRetry={loadDashboard} />;
  }

  const metrics = [
    { code: 'REV', label: 'Gross Revenue', value: formatCurrency(stats.totalRevenue), accent: 'text-emerald-900' },
    { code: 'ORD', label: 'Total Orders', value: String(stats.totalOrders ?? 0).padStart(2, '0'), accent: 'text-[#141413]' },
    { code: 'SKU', label: 'Active Products', value: String(stats.totalProducts ?? 0).padStart(2, '0'), accent: 'text-[#141413]' },
    { code: 'PND', label: 'Pending Fulfillment', value: String(stats.pendingOrders ?? 0).padStart(2, '0'), accent: 'text-[#E84C2B]' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#D6D4CC]">
        <div>
          <span className="text-[10px] font-mono-tech uppercase tracking-widest text-[#E84C2B]">
            PATTERN // OPS METRICS
          </span>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#141413]">
            Operations Overview
          </h1>
          <p className="text-xs font-mono-tech uppercase tracking-wider text-[#71716D] mt-1">
            Live Revenue, Catalog Inventory &amp; Order Ledger
          </p>
        </div>
        <Link to="/admin/products/new">
          <Button>
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            New Product
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#D6D4CC] border border-[#D6D4CC]">
        {metrics.map((m) => (
          <div key={m.label} className="bg-white p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[10px] font-mono-tech uppercase tracking-widest text-[#71716D]">
              <span>{m.label}</span>
              <span>{m.code}</span>
            </div>
            <p className={`mt-4 font-mono-tech text-2xl sm:text-3xl font-bold ${m.accent}`}>
              {m.value}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-[#D6D4CC] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#D6D4CC] flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono-tech uppercase tracking-widest text-[#71716D]">
              RECENT ACTIVITY
            </span>
            <h2 className="font-display text-base font-bold text-[#141413]">Latest Orders</h2>
          </div>
          <Link
            to="/admin/orders"
            className="inline-flex items-center gap-1 text-xs font-mono-tech uppercase tracking-wider font-semibold text-[#E84C2B] hover:underline"
          >
            Manage All
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F7F6F2] text-[#71716D] text-[10px] font-mono-tech uppercase tracking-widest border-b border-[#D6D4CC]">
              <tr>
                <th className="px-6 py-3">Order ID</th>
                <th className="px-6 py-3">Customer</th>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE8E0]">
              {recentOrders.map((order) => (
                <tr key={order._id} className="hover:bg-[#F7F6F2]/60 transition-colors">
                  <td className="px-6 py-3.5 font-mono-tech text-xs font-semibold text-[#141413]">
                    {order._id}
                  </td>
                  <td className="px-6 py-3.5 text-[#141413] font-medium">
                    {order.customer?.name || order.shippingAddress?.fullName || 'Customer'}
                  </td>
                  <td className="px-6 py-3.5 font-mono-tech text-xs text-[#71716D]">
                    {formatDate(order.createdAt)}
                  </td>
                  <td className="px-6 py-3.5">
                    <Badge variant={getOrderStatusVariant(order.orderStatus)}>
                      {order.orderStatus}
                    </Badge>
                  </td>
                  <td className="px-6 py-3.5 text-right font-mono-tech font-semibold text-[#141413]">
                    {formatCurrency(order.totalAmount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
