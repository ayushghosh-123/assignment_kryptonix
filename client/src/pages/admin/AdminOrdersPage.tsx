import { useCallback, useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { adminService } from '../../services/adminService';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { ORDER_STATUS_TRANSITIONS } from '../../utils/constants';
import Badge, { getOrderStatusVariant } from '../../components/ui/Badge';
import EmptyState from '../../components/ui/EmptyState';
import ErrorState from '../../components/ui/ErrorState';
import type { OrderStatus, StoreOrder } from '../../types/store';

const ORDER_STATUSES: OrderStatus[] = [
  'pending',
  'confirmed',
  'shipped',
  'delivered',
  'cancelled',
];

export default function AdminOrdersPage() {
  const { showToast } = useApp();
  const [orders, setOrders] = useState<StoreOrder[]>([]);
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all');
  const [loading, setLoading] = useState(true);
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
    loadOrders();
  }, [loadOrders]);

  const handleStatusChange = async (orderId: string, nextStatus: OrderStatus) => {
    if (updatingId) return;
    setUpdatingId(orderId);
    try {
      const data = await adminService.updateOrderStatus(orderId, nextStatus);
      setOrders((prev) =>
        prev.map((o) =>
          o._id === orderId ? { ...o, orderStatus: data.order.orderStatus } : o
        )
      );
      showToast(`Order ${orderId} updated to ${nextStatus}`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : (err as { message?: string })?.message;
      showToast(msg || 'Failed to update order status', 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return <div className="h-64 bg-white border border-[#D6D4CC] animate-pulse" />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={loadOrders} />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#D6D4CC]">
        <div>
          <span className="text-[10px] font-mono-tech uppercase tracking-widest text-[#E84C2B]">
            FULFILLMENT // LEDGER
          </span>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#141413]">
            Order Management
          </h1>
          <p className="text-xs font-mono-tech uppercase tracking-wider text-[#71716D] mt-1">
            Inspect customer orders &amp; advance fulfillment status
          </p>
        </div>

        <select
          aria-label="Filter orders by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | OrderStatus)}
          className="border border-[#D6D4CC] bg-white px-3.5 py-2 text-xs font-mono-tech uppercase tracking-wider text-[#141413] focus:border-[#141413] focus:outline-none"
        >
          <option value="all">All Statuses</option>
          {ORDER_STATUSES.map((s) => (
            <option key={s} value={s} className="uppercase">
              {s}
            </option>
          ))}
        </select>
      </div>

      {orders.length === 0 ? (
        <EmptyState
          title="No orders match this filter"
          description="Try clearing the status filter to inspect all orders."
          actionLabel="Show All Orders"
          onAction={() => setStatusFilter('all')}
        />
      ) : (
        <div className="bg-white border border-[#D6D4CC] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F7F6F2] text-[#71716D] text-[10px] font-mono-tech uppercase tracking-widest border-b border-[#D6D4CC]">
                <tr>
                  <th className="px-6 py-3">Order ID</th>
                  <th className="px-6 py-3">Customer</th>
                  <th className="px-6 py-3">Date</th>
                  <th className="px-6 py-3">Total</th>
                  <th className="px-6 py-3">Payment</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Transition</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE8E0]">
                {orders.map((order) => {
                  const allowedNext = ORDER_STATUS_TRANSITIONS[order.orderStatus] || [];
                  return (
                    <tr key={order._id} className="hover:bg-[#F7F6F2]/60 transition-colors">
                      <td className="px-6 py-3.5 font-mono-tech text-xs font-semibold text-[#141413]">
                        {order._id}
                      </td>
                      <td className="px-6 py-3.5">
                        <p className="font-semibold text-[#141413]">
                          {order.customer?.name || order.shippingAddress?.fullName || 'Customer'}
                        </p>
                        <p className="text-xs text-[#71716D]">{order.customer?.email || ''}</p>
                      </td>
                      <td className="px-6 py-3.5 font-mono-tech text-xs text-[#71716D]">
                        {formatDate(order.createdAt)}
                      </td>
                      <td className="px-6 py-3.5 font-mono-tech font-semibold text-[#141413]">
                        {formatCurrency(order.totalAmount)}
                      </td>
                      <td className="px-6 py-3.5">
                        <Badge variant={getOrderStatusVariant(order.paymentStatus)}>
                          {order.paymentStatus}
                        </Badge>
                      </td>
                      <td className="px-6 py-3.5">
                        <Badge variant={getOrderStatusVariant(order.orderStatus)}>
                          {order.orderStatus}
                        </Badge>
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        {allowedNext.length > 0 ? (
                          <select
                            aria-label={`Change status for order ${order._id}`}
                            value={order.orderStatus}
                            disabled={updatingId === order._id}
                            onChange={(e) =>
                              handleStatusChange(order._id, e.target.value as OrderStatus)
                            }
                            className="border border-[#D6D4CC] bg-white px-2.5 py-1.5 text-xs font-mono-tech uppercase text-[#141413] focus:border-[#141413] focus:outline-none"
                          >
                            <option value={order.orderStatus} disabled>
                              {order.orderStatus}
                            </option>
                            {allowedNext.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <span className="text-[11px] font-mono-tech uppercase tracking-wider text-[#71716D]">
                            Finalized
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
