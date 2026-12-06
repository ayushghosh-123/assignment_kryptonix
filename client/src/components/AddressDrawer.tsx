import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, X } from 'lucide-react';
import Button from './ui/Button';
import type { ShippingAddress } from '../types/store';

interface AddressDrawerProps {
  open: boolean;
  mode: 'add' | 'edit';
  initialAddress: ShippingAddress;
  saving: boolean;
  serverError?: string | null;
  canUnsetDefault?: boolean;
  onClose: () => void;
  onSubmit: (address: ShippingAddress) => Promise<void> | void;
}

const INPUT_CLASS =
  'w-full border border-[#D6D4CC] bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#9E9C95] focus:border-[#141413] focus:outline-none transition-colors';

const LABEL_CLASS =
  'block text-[10px] font-mono-tech uppercase tracking-[0.14em] text-[#4A4A46] mb-1.5';

function validateAddress(addr: ShippingAddress): Record<string, string> {
  const errors: Record<string, string> = {};
  if (addr.fullName.trim().length < 2) errors.fullName = 'Recipient name must be at least 2 characters.';
  if (addr.phone.trim().length < 6) errors.phone = 'Enter a valid contact phone number.';
  if (addr.street.trim().length < 3) errors.street = 'Street address is required.';
  if (addr.city.trim().length < 2) errors.city = 'City is required.';
  if (addr.state.trim().length < 2) errors.state = 'State is required.';
  if (addr.postalCode.trim().length < 3) errors.postalCode = 'Postal code is required.';
  return errors;
}

export default function AddressDrawer({
  open,
  mode,
  initialAddress,
  saving,
  serverError,
  canUnsetDefault = true,
  onClose,
  onSubmit,
}: AddressDrawerProps) {
  const [form, setForm] = useState<ShippingAddress>(initialAddress);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) return;
    setForm(initialAddress);
    setErrors({});
  }, [open, initialAddress]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !saving) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, saving, onClose]);

  const handleFieldChange = <K extends keyof ShippingAddress>(
    field: K,
    value: ShippingAddress[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleFormSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (saving) return;

    const nextErrors = validateAddress(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    await onSubmit({
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      street: form.street.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      postalCode: form.postalCode.trim(),
      country: form.country?.trim() || 'India',
      isDefault: Boolean(form.isDefault),
    });
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end items-end sm:items-stretch"
          role="dialog"
          aria-modal="true"
          aria-labelledby="address-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => !saving && onClose()}
            className="fixed inset-0 bg-[#141413]/55 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg bg-[#F7F6F2] h-[92vh] sm:h-full flex flex-col border-t sm:border-t-0 sm:border-l border-[#141413]/20 shadow-2xl"
          >
            <div className="px-6 py-4 border-b border-[#D6D4CC] bg-white flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#E84C2B] block">
                  {mode === 'add' ? 'New Delivery Address' : 'Update Address'}
                </span>
                <h2
                  id="address-drawer-title"
                  className="font-display text-lg font-bold text-[#141413] mt-0.5 flex items-center gap-2"
                >
                  <MapPin className="w-4 h-4 text-[#4A4A46]" strokeWidth={1.75} aria-hidden="true" />
                  {mode === 'add' ? 'Add Delivery Address' : 'Edit Delivery Address'}
                </h2>
              </div>
              <button
                type="button"
                disabled={saving}
                onClick={onClose}
                className="p-2 border border-transparent hover:border-[#D6D4CC] text-[#4A4A46] hover:bg-[#F7F6F2] hover:text-[#141413] transition-colors disabled:opacity-40"
                aria-label="Close address drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={handleFormSubmit}
              noValidate
              className="flex-1 overflow-y-auto px-6 py-6 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                {serverError && (
                  <div
                    role="alert"
                    className="border border-rose-800/30 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-900"
                  >
                    {serverError}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="addr-fullname" className={LABEL_CLASS}>
                      Recipient Name
                    </label>
                    <input
                      id="addr-fullname"
                      autoComplete="name"
                      value={form.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      placeholder="Full name"
                      className={`${INPUT_CLASS} ${errors.fullName ? 'border-rose-700' : ''}`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-rose-700">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="addr-phone" className={LABEL_CLASS}>
                      Contact Phone
                    </label>
                    <input
                      id="addr-phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      placeholder="+91 00000 00000"
                      className={`${INPUT_CLASS} font-mono-tech ${errors.phone ? 'border-rose-700' : ''}`}
                    />
                    {errors.phone && <p className="mt-1 text-xs text-rose-700">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="addr-street" className={LABEL_CLASS}>
                    Street Address
                  </label>
                  <input
                    id="addr-street"
                    autoComplete="street-address"
                    value={form.street}
                    onChange={(e) => handleFieldChange('street', e.target.value)}
                    placeholder="House / flat, building, street"
                    className={`${INPUT_CLASS} ${errors.street ? 'border-rose-700' : ''}`}
                  />
                  {errors.street && <p className="mt-1 text-xs text-rose-700">{errors.street}</p>}
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="addr-city" className={LABEL_CLASS}>
                      City
                    </label>
                    <input
                      id="addr-city"
                      autoComplete="address-level2"
                      value={form.city}
                      onChange={(e) => handleFieldChange('city', e.target.value)}
                      placeholder="City"
                      className={`${INPUT_CLASS} ${errors.city ? 'border-rose-700' : ''}`}
                    />
                    {errors.city && <p className="mt-1 text-xs text-rose-700">{errors.city}</p>}
                  </div>

                  <div>
                    <label htmlFor="addr-state" className={LABEL_CLASS}>
                      State
                    </label>
                    <input
                      id="addr-state"
                      autoComplete="address-level1"
                      value={form.state}
                      onChange={(e) => handleFieldChange('state', e.target.value)}
                      placeholder="State"
                      className={`${INPUT_CLASS} ${errors.state ? 'border-rose-700' : ''}`}
                    />
                    {errors.state && <p className="mt-1 text-xs text-rose-700">{errors.state}</p>}
                  </div>

                  <div>
                    <label htmlFor="addr-postal" className={LABEL_CLASS}>
                      Postal Code
                    </label>
                    <input
                      id="addr-postal"
                      autoComplete="postal-code"
                      value={form.postalCode}
                      onChange={(e) => handleFieldChange('postalCode', e.target.value)}
                      placeholder="6-digit PIN code"
                      className={`${INPUT_CLASS} font-mono-tech ${errors.postalCode ? 'border-rose-700' : ''}`}
                    />
                    {errors.postalCode && (
                      <p className="mt-1 text-xs text-rose-700">{errors.postalCode}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="addr-country" className={LABEL_CLASS}>
                    Country / Region
                  </label>
                  <input
                    id="addr-country"
                    autoComplete="country-name"
                    value={form.country || 'India'}
                    onChange={(e) => handleFieldChange('country', e.target.value)}
                    placeholder="India"
                    className={INPUT_CLASS}
                  />
                </div>

                <label className="flex items-start gap-3 pt-2 border-t border-[#EAE8E0] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={Boolean(form.isDefault)}
                    disabled={!canUnsetDefault && Boolean(form.isDefault)}
                    onChange={(e) => handleFieldChange('isDefault', e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#141413] border-[#D6D4CC]"
                  />
                  <span>
                    <span className="block text-xs font-semibold text-[#141413]">
                      Set as default delivery address
                    </span>
                    <span className="block text-xs text-[#71716D] mt-0.5">
                      Pre-selected automatically during Razorpay checkout.
                    </span>
                  </span>
                </label>
              </div>

              <div className="pt-4 border-t border-[#D6D4CC] flex items-center justify-end gap-3 bg-[#F7F6F2]">
                <Button type="button" variant="secondary" disabled={saving} onClick={onClose}>
                  Cancel
                </Button>
                <Button type="submit" variant="dark" disabled={saving}>
                  {saving
                    ? 'Saving...'
                    : mode === 'add'
                      ? 'Save Address'
                      : 'Update Address'}
                </Button>
              </div>
            </form>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
