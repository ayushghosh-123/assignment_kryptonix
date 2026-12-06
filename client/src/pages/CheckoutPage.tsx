import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Lock, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { orderService } from '../services/orderService';
import { formatCurrency } from '../utils/formatters';
import { loadRazorpayScript } from '../utils/razorpay';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import type { ShippingAddress } from '../types/store';

export default function CheckoutPage() {
  const {
    user,
    cart,
    cartSubtotal,
    refreshCart,
    setLastConfirmedOrder,
    showToast,
  } = useApp();
  const navigate = useNavigate();
  const defaultAddr = user?.addresses?.[0];

  const [address, setAddress] = useState<ShippingAddress>({
    fullName: defaultAddr?.fullName || user?.name || '',
    phone: defaultAddr?.phone || '',
    street: defaultAddr?.street || '',
    city: defaultAddr?.city || '',
    state: defaultAddr?.state || '',
    postalCode: defaultAddr?.postalCode || '',
    country: defaultAddr?.country || 'India',
  });

  useEffect(() => {
    if (!user) return;
    const saved = user.addresses?.[0];
    setAddress((prev) => ({
      fullName: prev.fullName || saved?.fullName || user.name || '',
      phone: prev.phone || saved?.phone || '',
      street: prev.street || saved?.street || '',
      city: prev.city || saved?.city || '',
      state: prev.state || saved?.state || '',
      postalCode: prev.postalCode || saved?.postalCode || '',
      country: prev.country || saved?.country || 'India',
    }));
  }, [user]);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const items = cart.items || [];

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <EmptyState
          title="Sign in to checkout"
          description="Please log in before placing an order."
          actionLabel="Go to Login"
          actionTo="/login"
        />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <EmptyState
          title="No items to checkout"
          description="Add products to your bag before proceeding to checkout."
          actionLabel="Browse Catalog"
          actionTo="/products"
        />
      </div>
    );
  }

  const validate = () => {
    const next: Record<string, string> = {};
    if (address.fullName.trim().length < 2) next.fullName = 'Full name is required.';
    if (address.phone.trim().length < 6) next.phone = 'Valid phone number is required.';
    if (address.street.trim().length < 3) next.street = 'Street address is required.';
    if (address.city.trim().length < 2) next.city = 'City is required.';
    if (address.state.trim().length < 2) next.state = 'State is required.';
    if (address.postalCode.trim().length < 3) next.postalCode = 'Postal code is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleCheckout = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting || !validate()) return;

    setSubmitting(true);
    setServerError('');

    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded || !window.Razorpay) {
        throw new Error('Failed to load Razorpay payment gateway. Check your connection.');
      }

      const checkoutRes = await orderService.checkout(address);
      const { razorpayOrder } = checkoutRes;

      const options = {
        key: razorpayOrder.keyId,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: 'PATTERN Commerce',
        description: 'PATTERN Order Payment',
        order_id: razorpayOrder.id,
        prefill: {
          name: address.fullName.trim(),
          email: user.email,
          contact: address.phone.replace(/\D/g, '').slice(-10),
        },
        theme: { color: '#E84C2B' },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            const verifyRes = await orderService.verifyPayment({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });
            setLastConfirmedOrder({
              order: verifyRes.order,
              payment: verifyRes.payment,
            });
            await refreshCart();
            navigate('/payment-confirmation');
          } catch (verifyErr) {
            const msg =
              verifyErr instanceof Error
                ? verifyErr.message
                : (verifyErr as { message?: string })?.message;
            setServerError(msg || 'Payment verification failed.');
            showToast(msg || 'Payment verification failed', 'error');
            setSubmitting(false);
          }
        },
        modal: {
          ondismiss: async () => {
            try {
              await orderService.failPayment({
                razorpayOrderId: razorpayOrder.id,
                reason: 'Checkout dismissed by customer',
              });
            } catch {
              // ignore fail-payment reporting errors on dismiss
            }
            showToast('Payment cancelled', 'error');
            setSubmitting(false);
          },
        },
      };

      const razorpayInstance = new window.Razorpay(options);
      razorpayInstance.on('payment.failed', async (failure) => {
        try {
          await orderService.failPayment({
            razorpayOrderId: razorpayOrder.id,
            reason: failure?.error?.description || 'Payment failed',
          });
        } catch {
          // ignore
        }
        setServerError(failure?.error?.description || 'Payment failed. Please retry.');
        setSubmitting(false);
      });
      razorpayInstance.open();
    } catch (err) {
      const msg = err instanceof Error ? err.message : (err as { message?: string })?.message;
      setServerError(msg || 'Checkout initialization failed.');
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full border border-[#D6D4CC] bg-[#F7F6F2]/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#141413] focus:outline-none transition-colors';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 mb-8 border-b border-[#D6D4CC]">
        <div>
          <span className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#71716D]">
            Secure Checkout
          </span>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#141413]">Checkout</h1>
        </div>
        <Link
          to="/cart"
          className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-wider text-[#4A4A46] hover:text-[#141413]"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Edit Bag
        </Link>
      </div>

      {serverError && (
        <div role="alert" className="mb-6 bg-rose-50 border border-rose-800/30 p-4 text-xs text-rose-800">
          {serverError}
        </div>
      )}

      <form onSubmit={handleCheckout} className="grid grid-cols-1 lg:grid-cols-12 gap-8" noValidate>
        <div className="lg:col-span-8 min-w-0 bg-white border border-[#D6D4CC] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#D6D4CC]">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#E84C2B]" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-[#141413]">
                Shipping Address
              </h2>
            </div>
            <Link
              to="/account"
              className="text-[11px] font-mono-tech uppercase tracking-wider text-[#71716D] hover:text-[#141413] underline underline-offset-4"
            >
              Address Book
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="chk-name" className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#4A4A46] mb-1">
                Full Name
              </label>
              <input
                id="chk-name"
                value={address.fullName}
                onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                className={inputClass}
              />
              {errors.fullName && <p className="mt-1 text-xs text-rose-700">{errors.fullName}</p>}
            </div>

            <div>
              <label htmlFor="chk-phone" className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#4A4A46] mb-1">
                Phone Number
              </label>
              <input
                id="chk-phone"
                type="tel"
                inputMode="tel"
                value={address.phone}
                onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                className={inputClass}
              />
              {errors.phone && <p className="mt-1 text-xs text-rose-700">{errors.phone}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="chk-street" className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#4A4A46] mb-1">
              Street Address
            </label>
            <input
              id="chk-street"
              value={address.street}
              onChange={(e) => setAddress({ ...address, street: e.target.value })}
              className={inputClass}
            />
            {errors.street && <p className="mt-1 text-xs text-rose-700">{errors.street}</p>}
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="chk-city" className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#4A4A46] mb-1">
                City
              </label>
              <input
                id="chk-city"
                value={address.city}
                onChange={(e) => setAddress({ ...address, city: e.target.value })}
                className={inputClass}
              />
              {errors.city && <p className="mt-1 text-xs text-rose-700">{errors.city}</p>}
            </div>

            <div>
              <label htmlFor="chk-state" className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#4A4A46] mb-1">
                State
              </label>
              <input
                id="chk-state"
                value={address.state}
                onChange={(e) => setAddress({ ...address, state: e.target.value })}
                className={inputClass}
              />
              {errors.state && <p className="mt-1 text-xs text-rose-700">{errors.state}</p>}
            </div>

            <div>
              <label htmlFor="chk-postal" className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#4A4A46] mb-1">
                Postal Code
              </label>
              <input
                id="chk-postal"
                inputMode="numeric"
                value={address.postalCode}
                onChange={(e) => setAddress({ ...address, postalCode: e.target.value })}
                className={inputClass}
              />
              {errors.postalCode && <p className="mt-1 text-xs text-rose-700">{errors.postalCode}</p>}
            </div>
          </div>

          <div className="pt-6 border-t border-[#D6D4CC]">
            <div className="flex items-center gap-2 mb-3">
              <CreditCard className="w-4 h-4 text-[#E84C2B]" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-[#141413]">
                Payment Method
              </h2>
            </div>
            <div className="border border-[#141413]/20 bg-[#F7F6F2] p-4 flex items-start gap-3">
              <Lock className="w-4 h-4 text-[#E84C2B] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#141413]">
                  Razorpay Secure Checkout
                </p>
                <p className="text-xs text-[#4A4A46] mt-1 leading-relaxed">
                  Pay via UPI, RuPay, credit or debit cards, or netbanking through Razorpay. Payment details are encrypted in transit and handled directly by Razorpay.
                </p>
              </div>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4 min-w-0 bg-white border border-[#D6D4CC] p-6 h-fit lg:sticky lg:top-24">
          <span className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#71716D]">
            Order Summary ({items.length})
          </span>
          <h2 className="font-display text-xl font-bold text-[#141413] mt-1 mb-4">Order Items</h2>

          <div className="space-y-3 border-b border-[#D6D4CC] pb-4 max-h-64 overflow-y-auto">
            {items.map(({ product, quantity, lineTotal }) => (
              <div key={product.id || product._id} className="flex justify-between gap-3 text-sm">
                <span className="text-[#4A4A46] line-clamp-1">
                  <span className="font-mono-tech text-xs text-[#141413] mr-1.5">{quantity}×</span>
                  {product.name}
                </span>
                <span className="font-mono-tech font-semibold text-[#141413] shrink-0">
                  {formatCurrency(lineTotal)}
                </span>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center py-5">
            <span className="font-mono-tech text-xs uppercase tracking-wider text-[#4A4A46]">
              Total Payable
            </span>
            <span className="font-mono-tech text-xl font-bold text-[#141413]">
              {formatCurrency(cartSubtotal)}
            </span>
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={submitting}>
            {submitting ? 'Opening Razorpay...' : 'Pay with Razorpay'}
          </Button>
        </aside>
      </form>
    </div>
  );
}
