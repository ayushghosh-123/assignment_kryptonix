import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShieldCheck, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../utils/formatters';
import { FREE_SHIPPING_THRESHOLD } from '../utils/constants';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import ConfirmDialog from '../components/ui/ConfirmDialog';

export default function CartPage() {
  const {
    user,
    cart,
    cartLoading,
    cartMutating,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useApp();
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  if (!user && (cart.items || []).length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <EmptyState
          title="Your shopping bag is empty"
          description="Explore our catalog or sign in to synchronize your saved items."
          actionLabel="Explore Catalog"
          actionTo="/products"
        />
      </div>
    );
  }

  if (cartLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-white border border-[#D6D4CC] p-8 animate-pulse space-y-4">
          <div className="h-6 w-48 bg-[#EAE8E0]" />
          <div className="h-24 w-full bg-[#EAE8E0]" />
          <div className="h-24 w-full bg-[#EAE8E0]" />
        </div>
      </div>
    );
  }

  const items = cart.items || [];

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <EmptyState
          title="Your shopping bag is empty"
          description="Browse our curated catalog and add items to begin checkout."
          actionLabel="Explore Catalog"
          actionTo="/products"
        />
      </div>
    );
  }

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 mb-8 border-b border-[#D6D4CC]">
        <div>
          <span className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#71716D]">
            Your Bag
          </span>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#141413]">
            Shopping Bag ({String(cart.totalItems || 0).padStart(2, '0')})
          </h1>
        </div>
        <Button variant="ghost" disabled={cartMutating} onClick={() => setConfirmClearOpen(true)}>
          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
          Clear Bag
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 min-w-0 space-y-3">
          {items.map(({ product, quantity, lineTotal }) => {
            const productId = product.id || product._id || '';
            return (
              <div
                key={productId}
                className="bg-white border border-[#D6D4CC] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-5"
              >
                <Link
                  to={`/products/${productId}`}
                  className="w-24 h-28 bg-[#EAE8E0] overflow-hidden shrink-0 border border-[#D6D4CC]"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-mono-tech uppercase tracking-widest text-[#E84C2B]">
                    {product.category}
                  </span>
                  <Link
                    to={`/products/${productId}`}
                    className="block font-display text-base font-bold text-[#141413] hover:text-[#E84C2B] line-clamp-1 mt-0.5"
                  >
                    {product.name}
                  </Link>
                  <div className="flex items-baseline justify-between gap-3 mt-1">
                    <span className="text-xs font-mono-tech text-[#71716D]">
                      {formatCurrency(product.price)} each
                    </span>
                    <span className="text-sm font-mono-tech font-bold text-[#141413]">
                      {formatCurrency(lineTotal)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-5 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#EAE8E0]">
                  <div className="inline-flex items-center border border-[#D6D4CC] bg-[#F7F6F2]">
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(productId, quantity - 1)}
                      disabled={cartMutating || quantity <= 1}
                      className="px-2.5 py-2 text-[#4A4A46] hover:bg-[#EAE8E0] disabled:opacity-35"
                      aria-label={`Decrease quantity for ${product.name}`}
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3.5 py-1 text-xs font-mono-tech font-semibold text-[#141413]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(productId, quantity + 1)}
                      disabled={cartMutating || quantity >= product.stock}
                      className="px-2.5 py-2 text-[#4A4A46] hover:bg-[#EAE8E0] disabled:opacity-35"
                      aria-label={`Increase quantity for ${product.name}`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={cartMutating}
                    onClick={() => removeFromCart(productId)}
                    className="inline-flex items-center gap-1 text-xs font-mono-tech uppercase tracking-wider text-rose-700 hover:underline disabled:opacity-40"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <aside className="lg:col-span-4 min-w-0 bg-white border border-[#D6D4CC] p-6 h-fit lg:sticky lg:top-24">
          <span className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#71716D]">
            Order Summary
          </span>
          <h2 className="font-display text-xl font-bold text-[#141413] mt-1 mb-5">
            Bag Total
          </h2>

          <div className="mb-5 p-3 bg-[#F7F6F2] border border-[#D6D4CC] text-[11px] font-mono-tech uppercase tracking-wider text-[#141413]">
            {remainingForFreeShipping === 0
              ? 'Complimentary express shipping unlocked'
              : `Add ${formatCurrency(remainingForFreeShipping)} more for free express shipping`}
          </div>

          <div className="space-y-3 text-sm border-b border-[#D6D4CC] pb-4">
            <div className="flex justify-between text-[#4A4A46]">
              <span>Subtotal</span>
              <span className="font-mono-tech font-semibold text-[#141413]">
                {formatCurrency(cartSubtotal)}
              </span>
            </div>
            <div className="flex justify-between text-[#4A4A46]">
              <span>Shipping</span>
              <span className="font-mono-tech text-xs uppercase text-emerald-800 font-semibold">
                Complimentary
              </span>
            </div>
          </div>

          <div className="flex justify-between items-center py-5 text-base font-bold text-[#141413]">
            <span className="font-mono-tech text-xs uppercase tracking-wider">Payable Total</span>
            <span className="font-mono-tech text-xl">{formatCurrency(cartSubtotal)}</span>
          </div>

          <Link to="/checkout" className="block">
            <Button size="lg" className="w-full">
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </Link>

          <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] font-mono-tech uppercase tracking-wider text-[#71716D]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#E84C2B]" aria-hidden="true" />
            Protected UPI, Cards &amp; Netbanking
          </p>
        </aside>
      </div>

      <ConfirmDialog
        isOpen={confirmClearOpen}
        title="Clear shopping bag?"
        message="This will remove all items from your active bag."
        confirmLabel="Clear Bag"
        onConfirm={async () => {
          setConfirmClearOpen(false);
          await clearCart();
        }}
        onCancel={() => setConfirmClearOpen(false)}
      />
    </div>
  );
}
