import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { orderService } from '../services/orderService';
import { formatCurrency, formatDate } from '../utils/formatters';
import Badge, { getOrderStatusVariant } from '../components/ui/Badge';
import EmptyState from '../components/ui/EmptyState';
import ErrorState from '../components/ui/ErrorState';
import type { StoreOrder, StorePayment } from '../types/store';

export default function OrderDetailPage() {
  const { id } = useParams();
  const [order, setOrder] = useState<StoreOrder | null>(null);
  const [payment, setPayment] = useState<StorePayment | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadOrder = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const data = await orderService.getOrderById(id);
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
  }, [id]);

  useEffect(() => {
    loadOrder();
  }, [loadOrder]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="bg-white border border-[#D6D4CC] p-8 animate-pulse space-y-4">
          <div className="h-7 w-64 bg-[#EAE8E0]" />
          <div className="h-24 w-full bg-[#EAE8E0]" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <ErrorState message={error} onRetry={loadOrder} />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <EmptyState
          title="Order not found"
          description="We could not locate an order record matching that identifier."
          actionLabel="Back to Orders"
          actionTo="/account/orders"
        />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link
        to="/account/orders"
        className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#4A4A46] hover:text-[#E84C2B]"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        Back to Order History
      </Link>

      <div className="mt-5 bg-white border border-[#D6D4CC] p-6 sm:p-8 space-y-7">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D6D4CC] pb-5">
          <div>
            <span className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#71716D]">
              Order Summary
            </span>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-[#141413] font-mono-tech mt-1">
              #{order._id.slice(-8).toUpperCase()}
            </h1>
            <p className="text-xs font-mono-tech text-[#71716D] mt-1.5 break-all">
              Placed on {formatDate(order.createdAt)} · Ref {order._id}
            </p>
          </div>
          <div className="flex gap-2">
            <Badge variant={getOrderStatusVariant(order.orderStatus)}>
              {order.orderStatus}
            </Badge>
            <Badge variant={getOrderStatusVariant(order.paymentStatus)}>
              {order.paymentStatus}
            </Badge>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-xs font-mono-tech uppercase tracking-widest text-[#71716D]">
            Items Ordered
          </h2>
          {order.items?.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between gap-4 py-3 border-b border-[#EAE8E0] last:border-b-0"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-16 object-cover bg-[#EAE8E0] border border-[#D6D4CC]"
                />
                <div>
                  <p className="text-sm font-semibold text-[#141413]">{item.name}</p>
                  <p className="text-xs font-mono-tech text-[#71716D] mt-0.5">
                    QTY {item.quantity} × {formatCurrency(item.price)}
                  </p>
                </div>
              </div>
              <span className="font-mono-tech text-sm font-bold text-[#141413]">
                {formatCurrency(item.price * item.quantity)}
              </span>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6 pt-5 border-t border-[#D6D4CC] text-sm">
          <div className="bg-[#F7F6F2] border border-[#D6D4CC] p-4">
            <h3 className="text-[10px] font-mono-tech uppercase tracking-widest text-[#71716D] mb-2">
              Shipping Address
            </h3>
            <p className="text-[#141413] font-semibold">{order.shippingAddress?.fullName}</p>
            <p className="text-[#4A4A46] mt-0.5">{order.shippingAddress?.street}</p>
            <p className="text-[#4A4A46]">
              {order.shippingAddress?.city}, {order.shippingAddress?.state}{' '}
              {order.shippingAddress?.postalCode}
            </p>
            <p className="text-[#4A4A46] font-mono-tech text-xs mt-1">{order.shippingAddress?.phone}</p>
          </div>

          <div className="bg-[#F7F6F2] border border-[#D6D4CC] p-4 space-y-2">
            <h3 className="text-[10px] font-mono-tech uppercase tracking-widest text-[#71716D] mb-2">
              Payment Details
            </h3>
            <p className="text-xs text-[#4A4A46] flex justify-between">
              <span>Status</span>
              <span className="font-mono-tech text-[#141413] font-semibold uppercase">
                {payment?.paymentStatus || order.paymentStatus}
              </span>
            </p>
            <p className="text-xs text-[#4A4A46] flex justify-between gap-3">
              <span>Razorpay Order</span>
              <span className="font-mono-tech text-[#141413] truncate">
                {payment?.razorpayOrderId || '—'}
              </span>
            </p>
            <p className="text-xs text-[#4A4A46] flex justify-between gap-3">
              <span>Razorpay Payment</span>
              <span className="font-mono-tech text-[#141413] truncate">
                {payment?.razorpayPaymentId || '—'}
              </span>
            </p>
            <div className="pt-2 border-t border-[#D6D4CC] flex justify-between items-center font-bold text-[#141413]">
              <span className="font-mono-tech text-xs uppercase tracking-wider">Order Total</span>
              <span className="font-mono-tech text-base">{formatCurrency(order.totalAmount)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
