import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { orderService } from '../services/orderService';
import { formatCurrency, formatDate } from '../utils/formatters';
import Badge, { getOrderStatusVariant } from '../components/ui/Badge';
import EmptyState from '../components/ui/EmptyState';
import ErrorState from '../components/ui/ErrorState';
import type { StoreOrder } from '../types/store';

export default function OrdersPage() {
  const { user } = useApp();
  const [orders, setOrders] = useState<StoreOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadOrders = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await orderService.getMyOrders({ page: 1, limit: 20 });
      setOrders(data.orders || []);
    } catch (err) {
      const msg = err instanceof Error ? err.message : (err as { message?: string })?.message;
      setError(msg || 'Unable to fetch order history.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user) {
      loadOrders();
    } else {
      setLoading(false);
    }
  }, [user, loadOrders]);

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <EmptyState
          title="Sign in to view your orders"
          description="Log in to track your orders and inspect payment confirmations."
          actionLabel="Go to Login"
          actionTo="/login"
        />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-10 space-y-4">
        <div className="h-8 w-48 bg-[#EAE8E0] animate-pulse" />
        <div className="h-24 w-full bg-white border border-[#D6D4CC] animate-pulse" />
        <div className="h-24 w-full bg-white border border-[#D6D4CC] animate-pulse" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12">
        <ErrorState message={error} onRetry={loadOrders} />
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <EmptyState
          title="No orders recorded yet"
          description="When you complete checkout, your order tracking and Razorpay status will appear here."
          actionLabel="Explore Catalog"
          actionTo="/products"
        />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 mb-8 border-b border-[#D6D4CC]">
        <div>
          <span className="text-[10px] font-mono-tech uppercase tracking-widest text-[#E84C2B]">
            ACCOUNT // LEDGER
          </span>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#141413]">Order History</h1>
          <p className="text-xs font-mono-tech uppercase tracking-wider text-[#71716D] mt-1.5">
            {orders.length} RECORDED TRANSACTION(S)
          </p>
        </div>
        <Link
          to="/account"
          className="text-xs font-mono-tech uppercase tracking-wider text-[#4A4A46] hover:text-[#E84C2B]"
        >
          Manage Profile →
        </Link>
      </div>

      <div className="space-y-3">
        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white border border-[#D6D4CC] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#141413]/40 transition-colors"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono-tech text-sm font-bold text-[#141413]">{order._id}</span>
                <Badge variant={getOrderStatusVariant(order.orderStatus)}>
                  {order.orderStatus}
                </Badge>
                <Badge variant={getOrderStatusVariant(order.paymentStatus)}>
                  Pay: {order.paymentStatus}
                </Badge>
              </div>
              <p className="text-xs font-mono-tech uppercase tracking-wider text-[#71716D] mt-2">
                Placed {formatDate(order.createdAt)} · {order.items?.length || 0} Item(s)
              </p>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#EAE8E0]">
              <span className="font-mono-tech text-base font-bold text-[#141413]">
                {formatCurrency(order.totalAmount)}
              </span>
              <Link
                to={`/account/orders/${order._id}`}
                className="inline-flex items-center gap-1 text-xs font-mono-tech uppercase tracking-wider font-semibold text-[#E84C2B] hover:underline"
              >
                Details
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
