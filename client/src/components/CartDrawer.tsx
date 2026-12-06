import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../utils/formatters';
import { FREE_SHIPPING_THRESHOLD } from '../utils/constants';
import Button from './ui/Button';

export default function CartDrawer() {
  const {
    cart,
    cartSubtotal,
    cartMutating,
    cartDrawerOpen,
    setCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
  } = useApp();

  useEffect(() => {
    if (!cartDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCartDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cartDrawerOpen, setCartDrawerOpen]);

  const items = cart.items || [];
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const progressPct = Math.min(100, Math.round((cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100));

  return (
    <AnimatePresence>
      {cartDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart drawer"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setCartDrawerOpen(false)}
            className="fixed inset-0 bg-[#141413]/60 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md bg-[#F7F6F2] h-full shadow-2xl flex flex-col border-l border-[#141413]/20"
          >
            <div className="px-6 py-4 border-b border-[#D6D4CC] bg-white flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono-tech uppercase tracking-widest text-[#71716D] block">
                  Selection // Spec
                </span>
                <h2 className="font-display text-lg font-bold text-[#141413]">
                  Your Bag ({String(cart.totalItems || 0).padStart(2, '0')})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCartDrawerOpen(false)}
                className="p-2 border border-transparent hover:border-[#D6D4CC] text-[#4A4A46] hover:bg-[#F7F6F2] hover:text-[#141413] transition-colors"
                aria-label="Close cart drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {items.length > 0 && (
              <div className="px-6 py-3 bg-[#EAE8E0]/70 border-b border-[#D6D4CC]">
                <div className="flex items-center justify-between text-[11px] font-mono-tech uppercase tracking-wider text-[#141413] mb-1.5">
                  <span>
                    {remainingForFreeShipping === 0
                      ? 'Complimentary express dispatch unlocked'
                      : `${formatCurrency(remainingForFreeShipping)} away from free dispatch`}
                  </span>
                  <span>{progressPct}%</span>
                </div>
                <div className="w-full h-1 bg-[#D6D4CC] overflow-hidden">
                  <div
                    className="h-full bg-[#E84C2B] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
              {items.length === 0 ? (
                <div className="text-center py-16 border border-dashed border-[#D6D4CC] bg-white p-6">
                  <div className="w-11 h-11 mx-auto mb-4 border border-[#D6D4CC] bg-[#F7F6F2] flex items-center justify-center text-[#4A4A46]">
                    <ShoppingBag className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <p className="font-display text-base font-bold text-[#141413]">Your bag is empty.</p>
                  <p className="text-xs text-[#71716D] mt-1">
                    Add pieces from the catalog to begin checkout.
                  </p>
                  <Link
                    to="/products"
                    onClick={() => setCartDrawerOpen(false)}
                    className="inline-block mt-5"
                  >
                    <Button variant="dark" size="sm">
                      Browse Catalog
                    </Button>
                  </Link>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {items.map(({ product, quantity, lineTotal }) => {
                    const productId = product.id || product._id || '';
                    return (
                      <motion.div
                        key={productId}
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 24 }}
                        transition={{ duration: 0.2 }}
                        className="flex gap-3.5 p-3 border border-[#D6D4CC] bg-white"
                      >
                        <Link
                          to={`/products/${productId}`}
                          onClick={() => setCartDrawerOpen(false)}
                          className="w-16 h-20 bg-[#EAE8E0] shrink-0 overflow-hidden block"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </Link>
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <Link
                              to={`/products/${productId}`}
                              onClick={() => setCartDrawerOpen(false)}
                              className="text-sm font-semibold text-[#141413] hover:text-[#E84C2B] line-clamp-1"
                            >
                              {product.name}
                            </Link>
                            <p className="text-xs font-mono-tech text-[#71716D] mt-0.5">
                              {formatCurrency(lineTotal)}
                            </p>
                          </div>

                          <div className="mt-2 flex items-center justify-between">
                            <div className="inline-flex items-center border border-[#D6D4CC] bg-[#F7F6F2]">
                              <button
                                type="button"
                                disabled={cartMutating || quantity <= 1}
                                onClick={() => updateCartQuantity(productId, quantity - 1)}
                                className="px-2 py-1 text-[#4A4A46] hover:bg-[#EAE8E0] disabled:opacity-35"
                                aria-label={`Decrease quantity for ${product.name}`}
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <motion.span
                                key={quantity}
                                initial={{ scale: 0.85, opacity: 0.6 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.15 }}
                                className="px-2.5 py-0.5 text-xs font-mono-tech font-semibold text-[#141413]"
                              >
                                {quantity}
                              </motion.span>
                              <button
                                type="button"
                                disabled={cartMutating || quantity >= product.stock}
                                onClick={() => updateCartQuantity(productId, quantity + 1)}
                                className="px-2 py-1 text-[#4A4A46] hover:bg-[#EAE8E0] disabled:opacity-35"
                                aria-label={`Increase quantity for ${product.name}`}
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <button
                              type="button"
                              disabled={cartMutating}
                              onClick={() => removeFromCart(productId)}
                              aria-label={`Remove ${product.name}`}
                              className="inline-flex items-center gap-1 text-[11px] font-mono-tech uppercase tracking-wider text-rose-700 hover:underline disabled:opacity-40"
                            >
                              <Trash2 className="w-3 h-3" aria-hidden="true" />
                              Remove
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#D6D4CC] bg-white p-6 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-mono-tech text-xs uppercase tracking-wider text-[#71716D]">
                    Subtotal
                  </span>
                  <span className="font-mono-tech text-base font-bold text-[#141413]">
                    {formatCurrency(cartSubtotal)}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Link to="/cart" onClick={() => setCartDrawerOpen(false)}>
                    <Button variant="secondary" className="w-full">
                      View Bag
                    </Button>
                  </Link>
                  <Link to="/checkout" onClick={() => setCartDrawerOpen(false)}>
                    <Button className="w-full">
                      Checkout
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
