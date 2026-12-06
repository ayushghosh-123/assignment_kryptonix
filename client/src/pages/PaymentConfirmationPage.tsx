import { Link } from 'react-router-dom';
import { Check, Receipt } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatDate } from '../utils/formatters';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import EmptyState from '../components/ui/EmptyState';

export default function PaymentConfirmationPage() {
  const { lastConfirmedOrder } = useApp();
  const order = lastConfirmedOrder?.order;
  const payment = lastConfirmedOrder?.payment;

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-14">
        <EmptyState
          title="No recent confirmation"
          description="Visit your order history to inspect past purchases, tracking statuses, and receipts."
          actionLabel="View My Orders"
          actionTo="/account/orders"
        />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-14">
      <div className="bg-white border border-[#D6D4CC] p-8 sm:p-10 text-center">
        <div className="w-14 h-14 bg-emerald-950/10 border border-emerald-800/25 text-emerald-900 flex items-center justify-center mx-auto mb-5">
          <Check className="w-7 h-7" strokeWidth={2} aria-hidden="true" />
        </div>

        <Badge variant="success">Payment Confirmed</Badge>
        <h1 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-[#141413]">
          Thank you — your order is confirmed.
        </h1>
        <p className="mt-2 text-sm text-[#4A4A46]">
          Order <span className="font-mono-tech font-semibold text-[#141413]">#{order._id.slice(-8).toUpperCase()}</span> placed on {formatDate(order.createdAt)}. We&apos;ll prepare your items for dispatch within 24–48 hours.
        </p>

        <div className="mt-8 bg-[#F7F6F2] border border-[#D6D4CC] p-5 text-left text-sm space-y-3">
          <div className="flex items-center gap-2 pb-2.5 border-b border-[#D6D4CC] text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#71716D]">
            <Receipt className="w-3.5 h-3.5 text-[#E84C2B]" aria-hidden="true" />
            Order &amp; Payment Summary
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-xs font-mono-tech uppercase tracking-wider text-[#71716D]">
              Order ID
            </span>
            <span className="font-mono-tech text-xs text-[#141413] break-all">
              {order._id}
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-xs font-mono-tech uppercase tracking-wider text-[#71716D]">
              Payment Reference
            </span>
            <span className="font-mono-tech text-xs text-[#141413] break-all">
              {payment?.razorpayPaymentId || '—'}
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-xs font-mono-tech uppercase tracking-wider text-[#71716D]">
              Total Paid
            </span>
            <span className="font-mono-tech font-bold text-[#141413]">
              {formatCurrency(order.totalAmount)}
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-xs font-mono-tech uppercase tracking-wider text-[#71716D]">
              Delivering To
            </span>
            <span className="text-[#141413] text-right font-medium">
              {order.shippingAddress?.city}, {order.shippingAddress?.state}
            </span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to={`/account/orders/${order._id}`}>
            <Button variant="dark">View Order Details</Button>
          </Link>
          <Link to="/products">
            <Button variant="secondary">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
