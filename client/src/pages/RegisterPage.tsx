import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, KeyRound, Lock, Mail, ShieldCheck, User } from 'lucide-react';
import { useApp } from '../hooks';
import Button from '../components/ui/Button';
import type { StoreProduct, UserRole } from '../types/store';

interface AuthLocationState {
  from?: string;
  message?: string;
  pendingProduct?: StoreProduct;
}

export default function RegisterPage() {
  const { register } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'customer' as UserRole,
    adminAuthCode: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const state = (location.state as AuthLocationState | null) || null;
  const redirectMessage = state?.message;
  const from = state?.from;
  const pendingProduct = state?.pendingProduct;

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Name must be at least 2 characters.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = 'Valid email is required.';
    if (form.password.length < 6) nextErrors.password = 'Password must be at least 6 characters.';
    if (form.password !== form.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }
    if (form.role === 'admin' && !form.adminAuthCode.trim()) {
      nextErrors.adminAuthCode = 'Admin authorization key is required.';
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
      const registeredUser = await register(
        {
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password,
          role: form.role,
          ...(form.role === 'admin' ? { adminAuthCode: form.adminAuthCode.trim() } : {}),
        },
        pendingProduct || null
      );
      const target =
        from || (registeredUser?.role === 'admin' ? '/admin' : '/products');
      navigate(target, { replace: true });
    } catch (err) {
      const message = err instanceof Error ? err.message : (err as { message?: string })?.message;
      setServerError(message || 'Unable to register.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="grid md:grid-cols-12 border border-[#D6D4CC] bg-white">
        <div className="md:col-span-5 bg-[#141413] text-[#F7F6F2] p-8 sm:p-10 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#2D2D2A]">
          <div>
            <span className="inline-block px-2.5 py-1 bg-[#E84C2B] text-white text-[10px] font-mono-tech uppercase tracking-[0.16em]">
              NEW ACCOUNT
            </span>
            <h1 className="mt-5 font-display text-3xl font-bold leading-tight">
              Create your PATTERN account.
            </h1>
            <p className="mt-3 text-sm text-[#B8B5AC] leading-relaxed">
              Save delivery addresses, select product finishes, and pay securely via UPI, cards, or netbanking.
            </p>
          </div>

          <div className="mt-10 pt-6 border-t border-[#2D2D2A] space-y-2 text-[11px] font-mono-tech uppercase tracking-wider text-[#9E9C95]">
            <p>· Full Colorway &amp; Spec Access</p>
            <p>· Multiple Saved Addresses</p>
            <p>· Instant Order Confirmation</p>
          </div>
        </div>

        <div className="md:col-span-7 p-8 sm:p-10">
          <span className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#71716D]">
            CREATE ACCOUNT
          </span>
          <h2 className="font-display text-2xl font-bold text-[#141413] mt-1">
            Create your account
          </h2>

          {redirectMessage && !serverError && (
            <div
              role="status"
              className="mt-4 bg-[#EAE8E0] border border-[#D6D4CC] p-3.5 text-xs font-medium text-[#141413]"
            >
              {redirectMessage}
            </div>
          )}

          {serverError && (
            <div role="alert" className="mt-4 bg-rose-50 border border-rose-800/30 p-3.5 text-xs text-rose-800">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label
                htmlFor="reg-name"
                className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#4A4A46] mb-1"
              >
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#71716D] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  id="reg-name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Full name"
                  className="w-full border border-[#D6D4CC] bg-[#F7F6F2]/50 pl-10 pr-3.5 py-2.5 text-sm focus:bg-white focus:border-[#141413] focus:outline-none"
                />
              </div>
              {errors.name && <p className="mt-1 text-xs text-rose-700">{errors.name}</p>}
            </div>

            <div>
              <label
                htmlFor="reg-email"
                className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#4A4A46] mb-1"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#71716D] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  id="reg-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Email address"
                  className="w-full border border-[#D6D4CC] bg-[#F7F6F2]/50 pl-10 pr-3.5 py-2.5 text-sm focus:bg-white focus:border-[#141413] focus:outline-none"
                />
              </div>
              {errors.email && <p className="mt-1 text-xs text-rose-700">{errors.email}</p>}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="reg-password"
                  className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#4A4A46] mb-1"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#71716D] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                  <input
                    id="reg-password"
                    type="password"
                    autoComplete="new-password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="Minimum 6 characters"
                    className="w-full border border-[#D6D4CC] bg-[#F7F6F2]/50 pl-10 pr-3.5 py-2.5 text-sm focus:bg-white focus:border-[#141413] focus:outline-none"
                  />
                </div>
                {errors.password && <p className="mt-1 text-xs text-rose-700">{errors.password}</p>}
              </div>

              <div>
                <label
                  htmlFor="reg-confirm"
                  className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#4A4A46] mb-1"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#71716D] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                  <input
                    id="reg-confirm"
                    type="password"
                    autoComplete="new-password"
                    value={form.confirmPassword}
                    onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                    placeholder="Re-enter password"
                    className="w-full border border-[#D6D4CC] bg-[#F7F6F2]/50 pl-10 pr-3.5 py-2.5 text-sm focus:bg-white focus:border-[#141413] focus:outline-none"
                  />
                </div>
                {errors.confirmPassword && (
                  <p className="mt-1 text-xs text-rose-700">{errors.confirmPassword}</p>
                )}
              </div>
            </div>

            <div>
              <span className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#4A4A46] mb-1.5">
                Account Type
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setForm({ ...form, role: 'customer', adminAuthCode: '' })}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 border text-xs font-mono-tech uppercase tracking-wider transition-colors ${
                    form.role === 'customer'
                      ? 'border-[#141413] bg-[#141413] text-[#F7F6F2]'
                      : 'border-[#D6D4CC] bg-[#F7F6F2]/50 text-[#4A4A46] hover:border-[#141413]'
                  }`}
                >
                  <User className="w-3.5 h-3.5" aria-hidden="true" />
                  Customer
                </button>
                <button
                  type="button"
                  onClick={() => setForm({ ...form, role: 'admin' })}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 border text-xs font-mono-tech uppercase tracking-wider transition-colors ${
                    form.role === 'admin'
                      ? 'border-[#E84C2B] bg-[#E84C2B] text-white'
                      : 'border-[#D6D4CC] bg-[#F7F6F2]/50 text-[#4A4A46] hover:border-[#141413]'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  Admin
                </button>
              </div>
            </div>

            {form.role === 'admin' && (
              <div>
                <label
                  htmlFor="reg-admin-code"
                  className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#4A4A46] mb-1"
                >
                  Admin Authorization Key
                </label>
                <div className="relative">
                  <KeyRound
                    className="w-4 h-4 text-[#71716D] absolute left-3.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    id="reg-admin-code"
                    type="password"
                    autoComplete="off"
                    value={form.adminAuthCode}
                    onChange={(e) => setForm({ ...form, adminAuthCode: e.target.value })}
                    placeholder="Enter authorization key"
                    className="w-full border border-[#D6D4CC] bg-[#F7F6F2]/50 pl-10 pr-3.5 py-2.5 text-sm focus:bg-white focus:border-[#141413] focus:outline-none"
                  />
                </div>
                <p className="mt-1 text-[11px] text-[#71716D]">
                  Admin access is granted only when authorized via key or an existing admin session.
                </p>
                {errors.adminAuthCode && (
                  <p className="mt-1 text-xs text-rose-700">{errors.adminAuthCode}</p>
                )}
              </div>
            )}

            <Button type="submit" className="w-full" size="lg" disabled={submitting}>
              {submitting ? 'Creating Account...' : 'Create Account'}
              {!submitting && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
            </Button>
          </form>

          <p className="mt-6 pt-5 border-t border-[#EAE8E0] text-center text-sm text-[#4A4A46]">
            Already registered?{' '}
            <Link
              to="/login"
              state={location.state}
              className="font-semibold text-[#E84C2B] hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
