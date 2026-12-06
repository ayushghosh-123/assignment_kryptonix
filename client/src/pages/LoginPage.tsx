import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Button from '../components/ui/Button';
import type { StoreProduct } from '../types/store';

interface AuthLocationState {
  from?: string;
  message?: string;
  pendingProduct?: StoreProduct;
}

export default function LoginPage() {
  const { login } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const state = (location.state as AuthLocationState | null) || null;
  const redirectMessage = state?.message;
  const from = state?.from;
  const pendingProduct = state?.pendingProduct;

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!password || password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting || !validate()) return;

    setSubmitting(true);
    setServerError('');
    try {
      const loggedInUser = await login(
        { email: email.trim(), password },
        pendingProduct || null
      );
      const target =
        from || (loggedInUser?.role === 'admin' ? '/admin' : '/products');
      navigate(target, { replace: true });
    } catch (err) {
      const message = err instanceof Error ? err.message : (err as { message?: string })?.message;
      setServerError(message || 'Unable to sign in.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <div className="grid md:grid-cols-12 border border-[#D6D4CC] bg-white">
        <div className="md:col-span-5 bg-[#141413] text-[#F7F6F2] p-8 sm:p-10 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#2D2D2A]">
          <div>
            <span className="inline-block px-2.5 py-1 bg-[#E84C2B] text-white text-[10px] font-mono-tech uppercase tracking-widest">
              PATTERN // ACCESS
            </span>
            <h1 className="mt-5 font-display text-3xl font-bold leading-tight">
              Welcome back to the studio catalog.
            </h1>
            <p className="mt-3 text-sm text-[#9E9C95] leading-relaxed">
              Sign in with your customer or administrator credentials to manage products, cart selections, and Razorpay orders.
            </p>
          </div>

          <div className="mt-10 pt-6 border-t border-[#2D2D2A] space-y-2 text-[11px] font-mono-tech uppercase tracking-wider text-[#9E9C95]">
            <p>· Encrypted HTTP-Only JWT Session</p>
            <p>· Real-Time Bag Synchronization</p>
            <p>· Order Status &amp; Payment Ledger</p>
          </div>
        </div>

        <div className="md:col-span-7 p-8 sm:p-10">
          <span className="text-[10px] font-mono-tech uppercase tracking-widest text-[#E84C2B]">
            PATTERN // AUTHENTICATE
          </span>
          <h2 className="font-display text-2xl font-bold text-[#141413] mt-1">
            Sign in to continue
          </h2>
          <p className="mt-1 text-sm text-[#4A4A46]">
            Enter your email and password below.
          </p>

          {redirectMessage && !serverError && (
            <div
              role="status"
              className="mt-5 bg-[#EAE8E0] border border-[#D6D4CC] p-3.5 text-xs font-medium text-[#141413]"
            >
              {redirectMessage}
            </div>
          )}

          {serverError && (
            <div role="alert" className="mt-5 bg-rose-50 border border-rose-800/30 p-3.5 text-xs text-rose-800">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            <div>
              <label
                htmlFor="login-email"
                className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#4A4A46] mb-1.5"
              >
                Email address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#71716D] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full border border-[#D6D4CC] bg-[#F7F6F2]/50 pl-10 pr-3.5 py-2.5 text-sm focus:bg-white focus:border-[#141413] focus:outline-none transition-colors"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-rose-700" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#4A4A46] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#71716D] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full border border-[#D6D4CC] bg-[#F7F6F2]/50 pl-10 pr-10 py-2.5 text-sm focus:bg-white focus:border-[#141413] focus:outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#71716D] hover:text-[#141413]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-rose-700" role="alert">
                  {errors.password}
                </p>
              )}
            </div>

            <Button type="submit" className="w-full" size="lg" disabled={submitting}>
              {submitting ? 'Signing In...' : 'Sign In'}
              {!submitting && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
            </Button>
          </form>

          <p className="mt-6 pt-5 border-t border-[#EAE8E0] text-center text-sm text-[#4A4A46]">
            Don&apos;t have an account?{' '}
            <Link
              to="/register"
              state={location.state}
              className="font-semibold text-[#E84C2B] hover:underline"
            >
              Create account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
