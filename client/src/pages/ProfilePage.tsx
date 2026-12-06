import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  Check,
  LogOut,
  MapPin,
  Package,
  Pencil,
  Plus,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { userService } from '../services/userService';
import { orderService } from '../services/orderService';
import { formatCurrency, formatDate } from '../utils/formatters';
import { FALLBACK_PRODUCT_IMAGE } from '../utils/constants';
import AddressDrawer from '../components/AddressDrawer';
import Badge, { getOrderStatusVariant } from '../components/ui/Badge';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import ErrorState from '../components/ui/ErrorState';
import type { ShippingAddress, StoreOrder } from '../types/store';

type SectionId = 'identity' | 'addresses' | 'orders' | 'session';

const NAV_SECTIONS: ReadonlyArray<{ id: SectionId; code: string; label: string }> = [
  { id: 'identity', code: '01', label: 'Identity' },
  { id: 'addresses', code: '02', label: 'Address Book' },
  { id: 'orders', code: '03', label: 'Recent Orders' },
];

const EMPTY_ADDRESS: ShippingAddress = {
  fullName: '',
  phone: '',
  street: '',
  city: '',
  state: '',
  postalCode: '',
  country: 'India',
  isDefault: false,
};

function normalizeAddresses(raw?: ShippingAddress[]): ShippingAddress[] {
  if (!Array.isArray(raw) || raw.length === 0) return [];
  const defaultIdx = raw.findIndex((addr) => addr.isDefault);
  const effectiveDefaultIdx = defaultIdx >= 0 ? defaultIdx : 0;
  const ordered = [
    raw[effectiveDefaultIdx],
    ...raw.filter((_, idx) => idx !== effectiveDefaultIdx),
  ];
  return ordered.map((addr, idx) => ({
    ...addr,
    country: addr.country || 'India',
    isDefault: idx === 0,
  }));
}

function getInitials(name?: string): string {
  const parts = (name || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'P/';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function ProfilePage() {
  const { user, setUser, logout, showToast } = useApp();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [recentOrders, setRecentOrders] = useState<StoreOrder[]>([]);
  const [activeSection, setActiveSection] = useState<SectionId>('identity');

  // Identity inline edit state
  const [editingIdentity, setEditingIdentity] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [nameError, setNameError] = useState('');
  const [savingName, setSavingName] = useState(false);
  const [identitySavedNotice, setIdentitySavedNotice] = useState(false);

  // Address Book state
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState<'add' | 'edit'>('add');
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [drawerInitialAddress, setDrawerInitialAddress] =
    useState<ShippingAddress>(EMPTY_ADDRESS);
  const [drawerError, setDrawerError] = useState<string | null>(null);
  const [savingAddress, setSavingAddress] = useState(false);
  const [confirmRemoveIndex, setConfirmRemoveIndex] = useState<number | null>(null);

  const loadAccountData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [profileRes, ordersRes] = await Promise.all([
        userService.getProfile(),
        orderService.getMyOrders({ page: 1, limit: 3 }).catch(() => ({ orders: [] })),
      ]);
      const normalized = normalizeAddresses(profileRes.user.addresses);
      const syncedUser = { ...profileRes.user, addresses: normalized };
      setUser(syncedUser);
      setNameInput(syncedUser.name || '');
      setRecentOrders(ordersRes.orders || []);
    } catch (err) {
      const msg = err instanceof Error ? err.message : (err as { message?: string })?.message;
      setError(msg || 'Failed to load profile.');
    } finally {
      setLoading(false);
    }
  }, [setUser]);

  useEffect(() => {
    if (user) {
      loadAccountData();
    } else {
      setLoading(false);
    }
    // Load once on mount while authenticated; subsequent updates flow from explicit saves.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!editingIdentity) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !savingName && user) {
        setNameInput(user.name || '');
        setNameError('');
        setEditingIdentity(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [editingIdentity, savingName, user]);

  useEffect(() => {
    if (loading || !user || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          const nextId = visible[0].target.id.replace('account-', '') as SectionId;
          setActiveSection(nextId);
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    );

    NAV_SECTIONS.forEach((sec) => {
      const el = document.getElementById(`account-${sec.id}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [loading, user]);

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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-pulse">
        <div className="pb-8 mb-10 border-b border-[#D6D4CC] space-y-3">
          <div className="h-3 w-36 bg-[#EAE8E0]" />
          <div className="h-9 w-72 bg-[#EAE8E0]" />
          <div className="h-4 w-56 bg-[#EAE8E0]" />
        </div>
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-3 space-y-3">
            <div className="h-24 bg-white border border-[#D6D4CC]" />
            <div className="h-40 bg-white border border-[#D6D4CC]" />
          </div>
          <div className="lg:col-span-9 space-y-8">
            <div className="h-48 bg-white border border-[#D6D4CC]" />
            <div className="h-56 bg-white border border-[#D6D4CC]" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <ErrorState message={error} onRetry={loadAccountData} />
      </div>
    );
  }

  const savedAddresses = normalizeAddresses(user.addresses);
  const nameChanged = nameInput.trim() !== (user.name || '').trim();

  const jumpToSection = (sectionId: SectionId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(`account-${sectionId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSaveIdentity = async (event: FormEvent) => {
    event.preventDefault();
    if (savingName || !nameChanged) return;

    const trimmed = nameInput.trim();
    if (trimmed.length < 2) {
      setNameError('Name must be at least 2 characters.');
      return;
    }

    setSavingName(true);
    setNameError('');
    try {
      const res = await userService.updateProfile({
        name: trimmed,
        addresses: savedAddresses,
      });
      setUser({ ...res.user, addresses: normalizeAddresses(res.user.addresses) });
      setEditingIdentity(false);
      setIdentitySavedNotice(true);
      setTimeout(() => setIdentitySavedNotice(false), 2600);
      showToast('Member identity updated');
    } catch (err) {
      const msg = err instanceof Error ? err.message : (err as { message?: string })?.message;
      setNameError(msg || 'Unable to update your name.');
    } finally {
      setSavingName(false);
    }
  };

  const persistAddresses = async (nextList: ShippingAddress[], successMessage: string) => {
    setSavingAddress(true);
    setDrawerError(null);
    try {
      const normalized = normalizeAddresses(nextList);
      const res = await userService.updateProfile({
        name: user.name,
        addresses: normalized,
      });
      setUser({ ...res.user, addresses: normalizeAddresses(res.user.addresses) });
      showToast(successMessage);
      return true;
    } catch (err) {
      const msg = err instanceof Error ? err.message : (err as { message?: string })?.message;
      const fallback = msg || 'Unable to update address book.';
      setDrawerError(fallback);
      showToast(fallback, 'error');
      return false;
    } finally {
      setSavingAddress(false);
    }
  };

  const openAddAddress = () => {
    setDrawerMode('add');
    setEditingIndex(null);
    setDrawerError(null);
    setDrawerInitialAddress({
      ...EMPTY_ADDRESS,
      fullName: user.name || '',
      isDefault: savedAddresses.length === 0,
    });
    setDrawerOpen(true);
  };

  const openEditAddress = (index: number) => {
    const target = savedAddresses[index];
    if (!target) return;
    setDrawerMode('edit');
    setEditingIndex(index);
    setDrawerError(null);
    setDrawerInitialAddress({ ...target });
    setDrawerOpen(true);
  };

  const handleDrawerSubmit = async (submitted: ShippingAddress) => {
    let nextList: ShippingAddress[];

    if (drawerMode === 'add') {
      const base = submitted.isDefault
        ? savedAddresses.map((addr) => ({ ...addr, isDefault: false }))
        : [...savedAddresses];
      nextList = submitted.isDefault
        ? [{ ...submitted, isDefault: true }, ...base]
        : [...base, { ...submitted, isDefault: base.length === 0 }];
    } else if (editingIndex !== null && savedAddresses[editingIndex]) {
      const updated = savedAddresses.map((addr, idx) => {
        if (idx === editingIndex) return submitted;
        return submitted.isDefault ? { ...addr, isDefault: false } : addr;
      });
      nextList = updated;
    } else {
      return;
    }

    const ok = await persistAddresses(
      nextList,
      drawerMode === 'add' ? 'Delivery address saved' : 'Delivery address updated'
    );
    if (ok) {
      setDrawerOpen(false);
    }
  };

  const handleSetDefault = async (index: number) => {
    if (savingAddress || index === 0) return;
    const chosen = savedAddresses[index];
    if (!chosen) return;
    const reordered = [
      { ...chosen, isDefault: true },
      ...savedAddresses
        .filter((_, idx) => idx !== index)
        .map((addr) => ({ ...addr, isDefault: false })),
    ];
    await persistAddresses(reordered, 'Default delivery address updated');
  };

  const handleRemoveAddress = async (index: number) => {
    if (savingAddress) return;
    const remaining = savedAddresses.filter((_, idx) => idx !== index);
    const ok = await persistAddresses(remaining, 'Address removed');
    if (ok) {
      setConfirmRemoveIndex(null);
    }
  };

  const handleSignOut = async () => {
    await logout();
    navigate('/', { replace: true, state: {} });
  };

  return (
    <div className="bg-[#F7F6F2] text-[#141413]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Editorial Account Masthead */}
        <header className="pb-7 border-b border-[#D6D4CC] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <span className="text-[10px] font-mono-tech uppercase tracking-[0.18em] text-[#71716D]">
              My Account
            </span>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141413]">
              {user.name}
            </h1>
            <p className="mt-2 text-xs font-mono-tech text-[#71716D] flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>{user.email}</span>
              <span aria-hidden="true">·</span>
              <span className="uppercase">{user.role}</span>
              {user.createdAt && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Member since {formatDate(user.createdAt)}</span>
                </>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link to="/products">
              <Button variant="secondary" size="sm">
                Explore Catalog
              </Button>
            </Link>
            <Link to="/account/orders">
              <Button variant="dark" size="sm">
                Order History
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </header>

        {/* Mobile Horizontal Section Strip */}
        <nav
          aria-label="Account sections"
          className="lg:hidden w-full max-w-full flex items-center gap-5 overflow-x-auto border-b border-[#D6D4CC] py-3 mb-6 whitespace-nowrap"
        >
          {NAV_SECTIONS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpToSection(item.id)}
                className={`shrink-0 min-h-[40px] px-1 text-xs font-mono-tech uppercase tracking-wider border-b-2 transition-colors ${
                  active
                    ? 'border-[#E84C2B] text-[#141413] font-semibold'
                    : 'border-transparent text-[#71716D] hover:text-[#141413]'
                }`}
              >
                {item.code} {item.label}
              </button>
            );
          })}
        </nav>

        {/* Asymmetric Two-Column Account Shell */}
        <div className="pt-4 lg:pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Desktop Sticky Rail */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 space-y-6">
              <div className="flex items-center gap-3 pb-5 border-b border-[#D6D4CC]">
                <div className="w-10 h-10 bg-[#141413] text-[#F7F6F2] font-mono-tech text-xs font-semibold flex items-center justify-center shrink-0">
                  {getInitials(user.name)}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#141413] truncate">{user.name}</p>
                  <p className="text-[11px] font-mono-tech uppercase tracking-wider text-[#71716D]">
                    {user.role === 'admin' ? 'Studio Admin' : 'Verified Member'}
                  </p>
                </div>
              </div>

              <nav aria-label="Account navigation" className="space-y-1">
                {NAV_SECTIONS.map((item) => {
                  const active = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => jumpToSection(item.id)}
                      className={`w-full flex items-center justify-between py-2 px-3 text-left text-xs font-mono-tech uppercase tracking-wider border-l-2 transition-colors ${
                        active
                          ? 'border-[#E84C2B] bg-white text-[#141413] font-semibold'
                          : 'border-transparent text-[#4A4A46] hover:text-[#141413] hover:bg-white/60'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-[10px] text-[#71716D]">{item.code}</span>
                    </button>
                  );
                })}


                {user.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="w-full flex items-center justify-between py-2 px-3 text-xs font-mono-tech uppercase tracking-wider text-[#E84C2B] hover:bg-white/60 border-l-2 border-transparent transition-colors"
                  >
                    <span>Admin Console</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                )}
              </nav>

              <div className="pt-4 border-t border-[#D6D4CC]">
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#71716D] hover:text-[#E84C2B] transition-colors py-1"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  Sign out
                </button>
              </div>
            </div>
          </aside>

          {/* Right Editorial Ledger Content */}
          <div className="lg:col-span-9 min-w-0 space-y-12">
            {/* 01 // Identity & Contact */}
            <section
              id="account-identity"
              className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-12 border-b border-[#D6D4CC] scroll-mt-24"
            >
              <div className="md:col-span-4 min-w-0 space-y-1.5">
                <span className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#71716D] block">
                  01 // IDENTITY
                </span>
                <h2 className="font-display text-lg font-bold text-[#141413]">
                  Personal Information
                </h2>
                <p className="text-xs text-[#71716D] leading-relaxed">
                  Primary display name and verified sign-in identifier used across orders and receipts.
                </p>
              </div>

              <div className="md:col-span-8 min-w-0 bg-white border border-[#D6D4CC]">
                <div className="px-6 py-4 border-b border-[#EAE8E0] flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-mono-tech uppercase tracking-wider text-[#4A4A46]">
                      Profile Record
                    </span>
                    {identitySavedNotice && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono-tech uppercase tracking-wider text-emerald-900">
                        <Check className="w-3 h-3" aria-hidden="true" />
                        Saved
                      </span>
                    )}
                  </div>

                  {!editingIdentity && (
                    <button
                      type="button"
                      onClick={() => {
                        setNameInput(user.name || '');
                        setNameError('');
                        setEditingIdentity(true);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-wider text-[#4A4A46] hover:text-[#141413] underline underline-offset-4 transition-colors"
                    >
                      <Pencil className="w-3 h-3" aria-hidden="true" />
                      Edit
                    </button>
                  )}
                </div>

                {editingIdentity ? (
                  <form onSubmit={handleSaveIdentity} noValidate className="p-6 space-y-5">
                    <div>
                      <label
                        htmlFor="prof-name"
                        className="block text-[10px] font-mono-tech uppercase tracking-[0.14em] text-[#4A4A46] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="prof-name"
                        autoFocus
                        autoComplete="name"
                        value={nameInput}
                        onChange={(e) => {
                          setNameInput(e.target.value);
                          if (nameError) setNameError('');
                        }}
                        className={`w-full border bg-white px-3.5 py-2.5 text-sm text-[#141413] focus:outline-none ${
                          nameError
                            ? 'border-rose-700'
                            : 'border-[#D6D4CC] focus:border-[#141413]'
                        }`}
                      />
                      {nameError && <p className="mt-1.5 text-xs text-rose-700">{nameError}</p>}
                    </div>

                    <div>
                      <span className="block text-[10px] font-mono-tech uppercase tracking-[0.14em] text-[#71716D] mb-1">
                        Email Address (Read-only)
                      </span>
                      <p className="text-sm font-mono-tech text-[#4A4A46]">{user.email}</p>
                    </div>

                    <div className="pt-2 border-t border-[#EAE8E0] flex items-center justify-end gap-3">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        disabled={savingName}
                        onClick={() => {
                          setNameInput(user.name || '');
                          setNameError('');
                          setEditingIdentity(false);
                        }}
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        variant="dark"
                        size="sm"
                        disabled={savingName || !nameChanged}
                      >
                        {savingName ? 'Saving...' : 'Save changes'}
                      </Button>
                    </div>
                  </form>
                ) : (
                  <dl className="divide-y divide-[#EAE8E0]">
                    <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <dt className="text-[11px] font-mono-tech uppercase tracking-wider text-[#71716D]">
                        Full Name
                      </dt>
                      <dd className="text-sm font-medium text-[#141413]">{user.name}</dd>
                    </div>
                    <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <dt className="text-[11px] font-mono-tech uppercase tracking-wider text-[#71716D]">
                        Email Address
                      </dt>
                      <dd className="text-sm font-mono-tech text-[#141413] flex flex-wrap items-center gap-2.5 min-w-0">
                        <span className="break-all">{user.email}</span>
                        <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 border border-[#D6D4CC] text-[#4A4A46]">
                          Verified
                        </span>
                      </dd>
                    </div>
                    <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <dt className="text-[11px] font-mono-tech uppercase tracking-wider text-[#71716D]">
                        Default Contact
                      </dt>
                      <dd className="text-sm font-mono-tech text-[#141413]">
                        {savedAddresses[0]?.phone || 'No phone on file'}
                      </dd>
                    </div>
                  </dl>
                )}
              </div>
            </section>

            {/* 02 // Address Book */}
            <section
              id="account-addresses"
              className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-12 border-b border-[#D6D4CC] scroll-mt-24"
            >
              <div className="md:col-span-4 min-w-0 space-y-2">
                <span className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#71716D] block">
                  02 // LOGISTICS
                </span>
                <h2 className="font-display text-lg font-bold text-[#141413]">Address Book</h2>
                <p className="text-xs text-[#71716D] leading-relaxed">
                  Manage saved shipping destinations. Your default address pre-fills Razorpay checkout automatically.
                </p>
                {savedAddresses.length > 0 && (
                  <div className="pt-2">
                    <Button variant="secondary" size="sm" onClick={openAddAddress}>
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      Add Address
                    </Button>
                  </div>
                )}
              </div>

              <div className="md:col-span-8 min-w-0">
                {savedAddresses.length === 0 ? (
                  <div className="border border-dashed border-[#D6D4CC] bg-white/70 p-8 text-center">
                    <MapPin
                      className="w-5 h-5 text-[#71716D] mx-auto mb-3"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <p className="font-display text-base font-semibold text-[#141413]">
                      No delivery address saved yet
                    </p>
                    <p className="text-xs text-[#71716D] mt-1 max-w-sm mx-auto">
                      Add a primary address now to skip manual entry during checkout.
                    </p>
                    <div className="mt-5">
                      <Button variant="dark" size="sm" onClick={openAddAddress}>
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        Add Shipping Address
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {savedAddresses.map((addr, idx) => {
                      const isDefault = idx === 0;
                      const confirmingDelete = confirmRemoveIndex === idx;

                      return (
                        <article
                          key={`${addr.street}-${addr.postalCode}-${idx}`}
                          className={`bg-white border border-[#D6D4CC] p-5 flex flex-col justify-between gap-5 transition-colors ${
                            isDefault ? 'border-t-2 border-t-[#141413]' : ''
                          }`}
                        >
                          <div className="space-y-2.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#71716D]">
                                Address {String(idx + 1).padStart(2, '0')}
                              </span>
                              {isDefault && (
                                <span className="border border-[#141413] px-1.5 py-0.5 text-[10px] font-mono-tech uppercase tracking-wider text-[#141413]">
                                  Default Shipping
                                </span>
                              )}
                            </div>

                            <div className="text-sm leading-relaxed text-[#4A4A46]">
                              <p className="font-semibold text-[#141413]">{addr.fullName}</p>
                              <p className="mt-1">{addr.street}</p>
                              <p>
                                {addr.city}, {addr.state} {addr.postalCode}
                              </p>
                              <p>{addr.country || 'India'}</p>
                              <p className="mt-2 font-mono-tech text-xs text-[#141413]">
                                {addr.phone}
                              </p>
                            </div>
                          </div>

                          <div className="pt-3.5 border-t border-[#EAE8E0] flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tech">
                            {confirmingDelete ? (
                              <div className="w-full flex items-center justify-between gap-2">
                                <span className="text-[11px] uppercase tracking-wider text-rose-800">
                                  Remove address?
                                </span>
                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    disabled={savingAddress}
                                    onClick={() => setConfirmRemoveIndex(null)}
                                    className="px-2 py-1 uppercase tracking-wider text-[#4A4A46] hover:text-[#141413]"
                                  >
                                    Cancel
                                  </button>
                                  <button
                                    type="button"
                                    disabled={savingAddress}
                                    onClick={() => handleRemoveAddress(idx)}
                                    className="px-2.5 py-1 bg-rose-700 text-white uppercase tracking-wider hover:bg-rose-800 disabled:opacity-50"
                                  >
                                    Remove
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <>
                                <div className="flex items-center gap-4">
                                  <button
                                    type="button"
                                    disabled={savingAddress}
                                    onClick={() => openEditAddress(idx)}
                                    className="inline-flex items-center gap-1 uppercase tracking-wider text-[#4A4A46] hover:text-[#141413] underline underline-offset-4 transition-colors"
                                  >
                                    <Pencil className="w-3 h-3" aria-hidden="true" />
                                    Edit
                                  </button>
                                  {!isDefault && (
                                    <button
                                      type="button"
                                      disabled={savingAddress}
                                      onClick={() => handleSetDefault(idx)}
                                      className="uppercase tracking-wider text-[#71716D] hover:text-[#141413] transition-colors"
                                    >
                                      Set Default
                                    </button>
                                  )}
                                </div>

                                <button
                                  type="button"
                                  disabled={savingAddress}
                                  onClick={() => setConfirmRemoveIndex(idx)}
                                  className="inline-flex items-center gap-1 uppercase tracking-wider text-[#71716D] hover:text-rose-700 transition-colors"
                                  aria-label={`Remove address ${addr.street}`}
                                >
                                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                              </>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            </section>

            {/* 03 // Recent Orders Preview */}
            <section
              id="account-orders"
              className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-12 border-b border-[#D6D4CC] scroll-mt-24"
            >
              <div className="md:col-span-4 min-w-0 space-y-2">
                <span className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#71716D] block">
                  03 // ORDERS
                </span>
                <h2 className="font-display text-lg font-bold text-[#141413]">Recent Orders</h2>
                <p className="text-xs text-[#71716D] leading-relaxed">
                  Quick summary of your latest purchases, delivery stages, and Razorpay receipts.
                </p>
                <div className="pt-2">
                  <Link
                    to="/account/orders"
                    className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-wider text-[#141413] hover:text-[#E84C2B] underline underline-offset-4 transition-colors"
                  >
                    View all orders
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="md:col-span-8 min-w-0">
                {recentOrders.length === 0 ? (
                  <div className="border border-dashed border-[#D6D4CC] bg-white/70 p-8 text-center">
                    <Package
                      className="w-5 h-5 text-[#71716D] mx-auto mb-3"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <p className="font-display text-base font-semibold text-[#141413]">
                      No orders placed yet
                    </p>
                    <p className="text-xs text-[#71716D] mt-1">
                      Completed purchases and Razorpay receipts will appear in your archive.
                    </p>
                    <div className="mt-5">
                      <Link to="/products">
                        <Button variant="secondary" size="sm">
                          Browse Catalog
                        </Button>
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="bg-white border border-[#D6D4CC] divide-y divide-[#EAE8E0]">
                    {recentOrders.map((order) => {
                      const firstItem = order.items?.[0];
                      const itemCount = order.items?.reduce((sum, i) => sum + i.quantity, 0) || 0;

                      return (
                        <Link
                          key={order._id}
                          to={`/account/orders/${order._id}`}
                          className="p-5 flex items-center justify-between gap-4 hover:bg-[#F7F6F2]/70 transition-colors group"
                        >
                          <div className="flex items-center gap-4 min-w-0">
                            <img
                              src={firstItem?.image || FALLBACK_PRODUCT_IMAGE}
                              alt={firstItem?.name || 'Order item'}
                              className="w-12 h-14 object-cover bg-[#EAE8E0] border border-[#D6D4CC] shrink-0"
                            />
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-mono-tech text-xs font-semibold text-[#141413]">
                                  #{order._id.slice(-8).toUpperCase()}
                                </span>
                                <Badge variant={getOrderStatusVariant(order.orderStatus)}>
                                  {order.orderStatus}
                                </Badge>
                                <Badge variant={getOrderStatusVariant(order.paymentStatus)}>
                                  {order.paymentStatus}
                                </Badge>
                              </div>
                              <p className="text-sm font-medium text-[#141413] truncate mt-1">
                                {firstItem?.name || 'Order summary'}
                                {order.items.length > 1
                                  ? ` + ${order.items.length - 1} more`
                                  : ''}
                              </p>
                              <p className="text-[11px] font-mono-tech text-[#71716D] mt-0.5">
                                {formatDate(order.createdAt)} · {itemCount}{' '}
                                {itemCount === 1 ? 'item' : 'items'}
                              </p>
                            </div>
                          </div>

                          <div className="text-right shrink-0 flex items-center gap-3">
                            <div>
                              <span className="block font-mono-tech text-sm font-bold text-[#141413]">
                                {formatCurrency(order.totalAmount)}
                              </span>
                              <span className="block text-[10px] font-mono-tech uppercase tracking-wider text-[#71716D] group-hover:text-[#E84C2B] mt-0.5">
                                View receipt
                              </span>
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            </section>
            
          </div>
        </div>
      </div>

      <AddressDrawer
        open={drawerOpen}
        mode={drawerMode}
        initialAddress={drawerInitialAddress}
        saving={savingAddress}
        serverError={drawerError}
        canUnsetDefault={savedAddresses.length > 1 && editingIndex !== 0}
        onClose={() => !savingAddress && setDrawerOpen(false)}
        onSubmit={handleDrawerSubmit}
      />
    </div>
  );
}
