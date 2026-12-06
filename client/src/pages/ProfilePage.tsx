import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList, Save } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { userService } from '../services/userService';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import ErrorState from '../components/ui/ErrorState';
import type { ShippingAddress } from '../types/store';

const EMPTY_ADDR: ShippingAddress = {
  fullName: '',
  phone: '',
  street: '',
  city: '',
  state: '',
  postalCode: '',
  country: 'India',
};

export default function ProfilePage() {
  const { user, setUser, showToast } = useApp();
  const [name, setName] = useState('');
  const [address, setAddress] = useState<ShippingAddress>(EMPTY_ADDR);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const loadProfile = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await userService.getProfile();
      setUser(data.user);
      setName(data.user.name || '');
      setAddress(data.user.addresses?.[0] || { ...EMPTY_ADDR, fullName: data.user.name || '' });
    } catch (err) {
      const msg = err instanceof Error ? err.message : (err as { message?: string })?.message;
      setError(msg || 'Failed to load profile.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      loadProfile();
    } else {
      setLoading(false);
    }
  }, []);

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <EmptyState
          title="Sign in to view your profile"
          description="Access your saved delivery addresses and account details."
          actionLabel="Go to Login"
          actionTo="/login"
        />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-white border border-[#D6D4CC] p-8 animate-pulse space-y-4">
          <div className="h-7 w-48 bg-[#EAE8E0]" />
          <div className="h-10 w-full bg-[#EAE8E0]" />
          <div className="h-10 w-full bg-[#EAE8E0]" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <ErrorState message={error} onRetry={loadProfile} />
      </div>
    );
  }

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (saving) return;

    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) nextErrors.name = 'Name must be at least 2 characters.';
    if (address.street.trim().length < 3) nextErrors.street = 'Street address is required.';
    if (address.phone.trim().length < 6) nextErrors.phone = 'Valid phone number is required.';
    if (address.city.trim().length < 2) nextErrors.city = 'City is required.';
    if (address.state.trim().length < 2) nextErrors.state = 'State is required.';
    if (address.postalCode.trim().length < 3) nextErrors.postalCode = 'Postal code is required.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSaving(true);
    try {
      const res = await userService.updateProfile({
        name: name.trim(),
        addresses: [
          {
            fullName: address.fullName.trim() || name.trim(),
            phone: address.phone.trim(),
            street: address.street.trim(),
            city: address.city.trim(),
            state: address.state.trim(),
            postalCode: address.postalCode.trim(),
            country: address.country || 'India',
            isDefault: true,
          },
        ],
      });
      setUser(res.user);
      showToast('Profile saved successfully');
    } catch (err) {
      const msg = err instanceof Error ? err.message : (err as { message?: string })?.message;
      showToast(msg || 'Unable to save profile', 'error');
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full border border-[#D6D4CC] bg-[#F7F6F2]/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#141413] focus:outline-none';

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 mb-8 border-b border-[#D6D4CC]">
        <div>
          <span className="text-[10px] font-mono-tech uppercase tracking-widest text-[#E84C2B]">
            MEMBER // DOSSIER
          </span>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#141413]">Customer Profile</h1>
          <p className="text-xs font-mono-tech text-[#71716D] mt-1">{user.email}</p>
        </div>
        <Link to="/account/orders">
          <Button variant="secondary">
            <ClipboardList className="w-3.5 h-3.5" aria-hidden="true" />
            Order History
          </Button>
        </Link>
      </div>

      <form
        onSubmit={handleSave}
        className="bg-white border border-[#D6D4CC] p-6 sm:p-8 space-y-5"
        noValidate
      >
        <div>
          <label
            htmlFor="prof-name"
            className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#4A4A46] mb-1"
          >
            Full Name
          </label>
          <input
            id="prof-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
          {errors.name && <p className="mt-1 text-xs text-rose-700">{errors.name}</p>}
        </div>

        <div className="pt-4 border-t border-[#D6D4CC]">
          <h2 className="font-display text-lg font-bold text-[#141413]">
            Default Shipping Address
          </h2>
          <p className="text-xs text-[#71716D] mt-0.5">
            Automatically pre-filled during Razorpay checkout.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="prof-street"
              className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#4A4A46] mb-1"
            >
              Street Address
            </label>
            <input
              id="prof-street"
              value={address.street}
              onChange={(e) => setAddress({ ...address, street: e.target.value })}
              className={inputClass}
            />
            {errors.street && <p className="mt-1 text-xs text-rose-700">{errors.street}</p>}
          </div>

          <div>
            <label
              htmlFor="prof-phone"
              className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#4A4A46] mb-1"
            >
              Phone Number
            </label>
            <input
              id="prof-phone"
              type="tel"
              value={address.phone}
              onChange={(e) => setAddress({ ...address, phone: e.target.value })}
              className={inputClass}
            />
            {errors.phone && <p className="mt-1 text-xs text-rose-700">{errors.phone}</p>}
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="prof-city"
              className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#4A4A46] mb-1"
            >
              City
            </label>
            <input
              id="prof-city"
              value={address.city}
              onChange={(e) => setAddress({ ...address, city: e.target.value })}
              className={inputClass}
            />
            {errors.city && <p className="mt-1 text-xs text-rose-700">{errors.city}</p>}
          </div>
          <div>
            <label
              htmlFor="prof-state"
              className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#4A4A46] mb-1"
            >
              State
            </label>
            <input
              id="prof-state"
              value={address.state}
              onChange={(e) => setAddress({ ...address, state: e.target.value })}
              className={inputClass}
            />
            {errors.state && <p className="mt-1 text-xs text-rose-700">{errors.state}</p>}
          </div>
          <div>
            <label
              htmlFor="prof-postal"
              className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#4A4A46] mb-1"
            >
              Postal Code
            </label>
            <input
              id="prof-postal"
              value={address.postalCode}
              onChange={(e) => setAddress({ ...address, postalCode: e.target.value })}
              className={inputClass}
            />
            {errors.postalCode && <p className="mt-1 text-xs text-rose-700">{errors.postalCode}</p>}
          </div>
        </div>

        <div className="pt-3 border-t border-[#EAE8E0]">
          <Button type="submit" disabled={saving}>
            <Save className="w-3.5 h-3.5" aria-hidden="true" />
            {saving ? 'Saving...' : 'Save Profile Changes'}
          </Button>
        </div>
      </form>
    </div>
  );
}
