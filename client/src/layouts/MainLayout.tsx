import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LogOut, ShoppingBag, ShieldCheck, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import CartDrawer from '../components/CartDrawer';

export default function MainLayout() {
  const { user, cartTotalItems, toast, logout, setCartDrawerOpen } = useApp();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleLogout = async () => {
    setMobileMenuOpen(false);
    await logout();
    navigate('/', { replace: true, state: {} });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative text-xs font-mono-tech uppercase tracking-widest transition-colors py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[#E84C2B] after:transition-all after:duration-200 ${
      isActive
        ? 'text-[#E84C2B] after:w-full'
        : 'text-[#4A4A46] hover:text-[#141413] after:w-0 hover:after:w-full'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#141413]">
      <div className="bg-[#141413] text-[#F7F6F2] border-b border-[#2D2D2A] text-[10px] sm:text-[11px] font-mono-tech uppercase tracking-[0.14em] py-2 px-4 text-center">
        PATTERN — COMPLIMENTARY INDIA SHIPPING ON ORDERS OVER ₹2,999
      </div>

      <header
        className={`sticky top-0 z-40 transition-all duration-300 border-b border-[#D6D4CC] ${
          scrolled
            ? 'bg-[#F7F6F2]/90 backdrop-blur-md shadow-xs'
            : 'bg-[#F7F6F2]/95 backdrop-blur-xs'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-10">
            <Link
              to={user ? '/products' : '/'}
              className="flex items-center gap-2.5 font-display font-bold text-xl tracking-tight text-[#141413]"
            >
              <span className="w-7 h-7 bg-[#E84C2B] text-white flex items-center justify-center text-xs font-mono-tech">
                P/
              </span>
              PATTERN
            </Link>

            {user && (
              <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
                <NavLink to="/products" className={navLinkClass}>
                  Catalog
                </NavLink>
                <NavLink to="/account/orders" className={navLinkClass}>
                  Orders
                </NavLink>
                <NavLink to="/account" end className={navLinkClass}>
                  Account
                </NavLink>
                {user.role === 'admin' && (
                  <NavLink to="/admin" className={navLinkClass}>
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      Admin
                    </span>
                  </NavLink>
                )}
              </nav>
            )}
          </div>

          <div className="flex items-center gap-3">
            {user ? (
              <>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setCartDrawerOpen(true)}
                  className="relative inline-flex items-center gap-2 px-3.5 py-2 border border-[#141413]/25 bg-white text-xs font-mono-tech uppercase tracking-wider text-[#141413] hover:border-[#141413] transition-colors"
                  aria-label={`Open shopping cart with ${cartTotalItems} items`}
                >
                  <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Bag</span>
                  <AnimatePresence mode="popLayout">
                    <motion.span
                      key={cartTotalItems}
                      initial={{ scale: 0.7, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.7, opacity: 0 }}
                      transition={{ duration: 0.16 }}
                      className={`px-1.5 py-0.5 text-[10px] font-semibold ${
                        cartTotalItems > 0 ? 'bg-[#E84C2B] text-white' : 'bg-[#EAE8E0] text-[#4A4A46]'
                      }`}
                    >
                      {String(cartTotalItems).padStart(2, '0')}
                    </motion.span>
                  </AnimatePresence>
                </motion.button>

                <div className="hidden sm:flex items-center gap-2">
                  <Link
                    to="/account"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono-tech uppercase tracking-wider text-[#4A4A46] hover:text-[#141413]"
                  >
                    <User className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                    {user.name?.split(' ')[0] || 'Account'}
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono-tech uppercase tracking-wider text-[#4A4A46] hover:text-[#E84C2B] transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                    Sign Out
                  </button>
                </div>
              </>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-3.5 py-2 text-xs font-mono-tech uppercase tracking-wider text-[#4A4A46] hover:text-[#141413] transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-xs font-mono-tech uppercase tracking-wider bg-[#141413] text-[#F7F6F2] hover:bg-[#E84C2B] transition-colors"
                >
                  Register
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden p-2 text-[#141413] hover:bg-[#EAE8E0]"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <div className="w-5 h-4 relative flex flex-col justify-between">
                <motion.span
                  animate={mobileMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="block h-0.5 w-full bg-current origin-center"
                />
                <motion.span
                  animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                  transition={{ duration: 0.15 }}
                  className="block h-0.5 w-full bg-current"
                />
                <motion.span
                  animate={mobileMenuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="block h-0.5 w-full bg-current origin-center"
                />
              </div>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden overflow-hidden border-t border-[#D6D4CC] bg-[#F7F6F2]"
            >
              <div className="px-4 py-4 space-y-2.5 font-mono-tech text-xs uppercase tracking-wider">
                {user ? (
                  <>
                    <Link to="/products" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-[#141413]">
                      Catalog
                    </Link>
                    <Link to="/cart" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-[#141413]">
                      Bag ({cartTotalItems})
                    </Link>
                    <Link to="/account/orders" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-[#141413]">
                      Orders
                    </Link>
                    <Link to="/account" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-[#141413]">
                      Account
                    </Link>
                    {user.role === 'admin' && (
                      <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-[#E84C2B]">
                        Admin Console
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="block pt-2 border-t border-[#D6D4CC] w-full text-left text-[#E84C2B]"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <div className="flex gap-4">
                    <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="text-[#141413]">
                      Login
                    </Link>
                    <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="text-[#E84C2B]">
                      Register
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {user && <CartDrawer />}

      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
            className={`fixed bottom-5 right-5 z-50 px-4 py-3 shadow-lg text-xs font-mono-tech uppercase tracking-wider border ${
              toast.type === 'error'
                ? 'bg-[#E84C2B] text-white border-[#C83718]'
                : 'bg-[#141413] text-[#F7F6F2] border-[#2D2D2A]'
            }`}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-[#141413] text-[#F7F6F2] border-t border-[#2D2D2A] mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid sm:grid-cols-3 gap-10 text-xs font-mono-tech uppercase tracking-wider">
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-white">PATTERN</p>
            <p className="mt-3 text-[#9E9C95] leading-relaxed normal-case font-sans text-sm max-w-xs">
              Everyday essentials crafted in anodized aluminum, Australian merino, 900D ripstop, and glazed stoneware.
            </p>
          </div>
          <div className="space-y-2.5 text-[#B8B6AE]">
            <p className="text-white mb-3">Storefront</p>
            {user ? (
              <>
                <Link to="/products" className="block hover:text-[#E84C2B] transition-colors">Catalog</Link>
                <Link to="/cart" className="block hover:text-[#E84C2B] transition-colors">Shopping Bag</Link>
                <Link to="/account/orders" className="block hover:text-[#E84C2B] transition-colors">My Orders</Link>
                <Link to="/account" className="block hover:text-[#E84C2B] transition-colors">My Account</Link>
              </>
            ) : (
              <>
                <Link to="/login" className="block hover:text-[#E84C2B] transition-colors">Sign In</Link>
                <Link to="/register" className="block hover:text-[#E84C2B] transition-colors">Create Account</Link>
              </>
            )}
          </div>
          <div className="space-y-2.5 text-[#B8B6AE]">
            <p className="text-white mb-3">Customer Care</p>
            <p>24–48h Tracked India Dispatch</p>
            <p>UPI, Cards &amp; Netbanking via Razorpay</p>
            <p>14-Day Unworn Exchanges</p>
            <p className="pt-2 text-[#71716D]">© {new Date().getFullYear()} PATTERN COMMERCE</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
