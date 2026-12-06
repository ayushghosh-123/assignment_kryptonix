import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { productService } from '../services/productService';
import { formatCurrency } from '../utils/formatters';
import { FALLBACK_PRODUCT_IMAGE } from '../utils/constants';
import { SHOWCASE_PRODUCTS } from '../utils/showcaseData';
import { getProductExtendedDetails } from '../utils/productCatalogDetails';
import ProductCard from '../components/ProductCard';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import ErrorState from '../components/ui/ErrorState';
import type { StoreProduct } from '../types/store';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, cartMutating, setCartDrawerOpen, showToast } = useApp();

  const [product, setProduct] = useState<StoreProduct | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<StoreProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedColorId, setSelectedColorId] = useState<string>('');
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const [pincode, setPincode] = useState('');
  const [deliveryStatus, setDeliveryStatus] = useState<string>(
    'Enter a 6-digit Indian PIN code to check estimated delivery.'
  );

  const loadProduct = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    setBrokenImages({});

    const showcaseMatch = SHOWCASE_PRODUCTS.find((p) => p._id === id);
    if (showcaseMatch) {
      setProduct(showcaseMatch);
      setRelatedProducts(
        SHOWCASE_PRODUCTS.filter((p) => p._id !== showcaseMatch._id).slice(0, 4)
      );
      setLoading(false);
      return;
    }

    try {
      const [detailRes, listRes] = await Promise.all([
        productService.getProductById(id),
        productService.getProducts({ page: 1, limit: 8 }).catch(() => ({ products: [] })),
      ]);
      const loaded = detailRes.product;
      setProduct(loaded);
      const pool =
        listRes.products && listRes.products.length > 1
          ? listRes.products
          : SHOWCASE_PRODUCTS;
      setRelatedProducts(
        pool.filter((p) => (p._id || p.id) !== (loaded._id || loaded.id)).slice(0, 4)
      );
    } catch (err) {
      const status = (err as { status?: number })?.status;
      if (status === 404) {
        setProduct(null);
      } else {
        const message = err instanceof Error ? err.message : (err as { message?: string })?.message;
        setError(message || 'Unable to load product details.');
      }
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadProduct();
    setQuantity(1);
    setAddedFeedback(false);
    setActiveImageIdx(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [loadProduct]);

  const details = useMemo(() => {
    return product ? getProductExtendedDetails(product) : null;
  }, [product]);

  useEffect(() => {
    if (!details) return;
    setSelectedColorId(details.colors[0]?.id || '');
    setSelectedOption(details.options[0]?.value || '');
    setActiveImageIdx(0);
  }, [details]);

  const activeColor = useMemo(() => {
    if (!details) return null;
    return details.colors.find((c) => c.id === selectedColorId) || details.colors[0] || null;
  }, [details, selectedColorId]);

  const galleryImages = useMemo(() => {
    if (!product || !details) return [];
    const seen = new Set<string>();
    const list: string[] = [];
    const candidates = [
      ...(activeColor ? [activeColor.image] : []),
      ...details.gallery,
      ...(details.gallery.length <= 1 && product.image ? [product.image] : []),
    ];
    for (const url of candidates) {
      if (url && !seen.has(url)) {
        seen.add(url);
        list.push(url);
      }
    }
    return list;
  }, [product, details, activeColor]);

  const currentImageUrl =
    galleryImages[activeImageIdx] ||
    activeColor?.image ||
    product?.image ||
    FALLBACK_PRODUCT_IMAGE;

  const displayImage = brokenImages[currentImageUrl]
    ? FALLBACK_PRODUCT_IMAGE
    : currentImageUrl;

  const handleSelectColor = (colorId: string) => {
    setSelectedColorId(colorId);
    setActiveImageIdx(0);
  };

  const handleCheckPincode = (e: FormEvent) => {
    e.preventDefault();
    const clean = pincode.replace(/\D/g, '');
    if (clean.length !== 6) {
      setDeliveryStatus('Enter a valid 6-digit Indian PIN code to check express ETA.');
      return;
    }
    const metro = clean.startsWith('70') || clean.startsWith('40') || clean.startsWith('11') || clean.startsWith('56');
    setDeliveryStatus(
      metro
        ? `Metro Express eligible for ${clean}: arrives in 2–3 business days.`
        : `Standard Courier available for ${clean}: arrives in 3–5 business days.`
    );
  };

  const handleAddToCart = async (goCheckout = false) => {
    if (!product) return;
    const ok = await addToCart(product, quantity);
    if (ok) {
      const optLabel =
        details?.options.find((o) => o.value === selectedOption)?.label || selectedOption;
      showToast(
        `Added "${product.name}" (${activeColor?.name || 'Standard'} · ${optLabel}) to bag`
      );
      if (goCheckout) {
        navigate('/checkout');
        return;
      }
      setAddedFeedback(true);
      setCartDrawerOpen(true);
      setTimeout(() => setAddedFeedback(false), 1800);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid md:grid-cols-12 gap-8 bg-white border border-[#D6D4CC] p-6 sm:p-10 animate-pulse">
          <div className="md:col-span-7 aspect-[4/4] bg-[#EAE8E0]" />
          <div className="md:col-span-5 space-y-5">
            <div className="h-4 w-28 bg-[#EAE8E0]" />
            <div className="h-9 w-3/4 bg-[#EAE8E0]" />
            <div className="h-10 w-36 bg-[#EAE8E0]" />
            <div className="h-28 w-full bg-[#EAE8E0]" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <ErrorState message={error} onRetry={loadProduct} />
      </div>
    );
  }

  if (!product || !details) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <EmptyState
          title="Product not found"
          description="The item you are looking for may have been retired from this collection."
          actionLabel="Return to Catalog"
          actionTo="/products"
        />
      </div>
    );
  }

  const outOfStock = product.stock <= 0;
  const discountPct =
    details.mrp && details.mrp > product.price
      ? Math.round(((details.mrp - product.price) / details.mrp) * 100)
      : 0;
  const activeOptionObj =
    details.options.find((o) => o.value === selectedOption) || details.options[0];
  const dynamicSku = activeColor ? `${details.sku}-${activeColor.skuSuffix}` : details.sku;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-12">
      {/* Breadcrumb Bar */}
      <nav
        className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#D6D4CC]"
        aria-label="Breadcrumb"
      >
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#4A4A46] hover:text-[#E84C2B] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Back to Catalog
        </Link>
        <div className="text-[11px] font-mono-tech uppercase tracking-wider text-[#71716D] truncate max-w-full sm:max-w-lg">
          <Link to={`/products?category=${encodeURIComponent(product.category)}`} className="hover:text-[#141413]">
            {product.category}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#141413] font-medium">{product.name}</span>
        </div>
      </nav>

      {/* Main 60/40 Product Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#D6D4CC] bg-white">
        {/* Left Gallery Panel (7/12) */}
        <div className="lg:col-span-7 min-w-0 bg-[#F7F6F2]/60 border-b lg:border-b-0 lg:border-r border-[#D6D4CC] p-4 sm:p-8 flex flex-col gap-5">
          <div className="flex flex-col-reverse sm:flex-row gap-4">
            {/* Thumbnail Rail */}
            {galleryImages.length > 1 && (
              <div
                className="flex sm:flex-col gap-2.5 overflow-x-auto sm:overflow-visible shrink-0"
                role="tablist"
                aria-label="Product angle thumbnails"
              >
                {galleryImages.map((imgUrl, idx) => {
                  const isActive = idx === activeImageIdx;
                  return (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      aria-label={`View image ${idx + 1} of ${galleryImages.length}`}
                      aria-selected={isActive}
                      className={`w-16 h-16 sm:w-20 sm:h-20 bg-[#EAE8E0] border overflow-hidden shrink-0 transition-all ${
                        isActive
                          ? 'border-[#141413] ring-1 ring-[#141413]'
                          : 'border-[#D6D4CC] opacity-75 hover:opacity-100 hover:border-[#71716D]'
                      }`}
                    >
                      <img
                        src={brokenImages[imgUrl] ? FALLBACK_PRODUCT_IMAGE : imgUrl}
                        alt={`${product.name} thumbnail ${idx + 1}`}
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [imgUrl]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}

            {/* Main Viewport */}
            <div className="relative flex-1 aspect-[4/4.2] bg-[#EAE8E0] overflow-hidden border border-[#D6D4CC] group">
              <img
                src={displayImage}
                alt={`${product.name} — ${activeColor?.name || 'Studio View'}`}
                onError={() =>
                  setBrokenImages((prev) => ({ ...prev, [currentImageUrl]: true }))
                }
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <span className="absolute top-3.5 left-3.5 bg-[#141413]/92 text-[#F7F6F2] px-3 py-1 text-[10px] font-mono-tech uppercase tracking-widest">
                {String(activeImageIdx + 1).padStart(2, '0')} /{' '}
                {String(galleryImages.length).padStart(2, '0')} · {activeColor?.name || product.category}
              </span>

              {galleryImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImageIdx((idx) =>
                        idx === 0 ? galleryImages.length - 1 : idx - 1
                      )
                    }
                    aria-label="Previous product image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 border border-[#D6D4CC] text-[#141413] flex items-center justify-center hover:bg-[#141413] hover:text-white transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImageIdx((idx) => (idx + 1) % galleryImages.length)
                    }
                    aria-label="Next product image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 border border-[#D6D4CC] text-[#141413] flex items-center justify-center hover:bg-[#141413] hover:text-white transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Gallery Reference Bar */}
          <div className="pt-3 border-t border-[#D6D4CC] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-tech uppercase tracking-wider text-[#71716D]">
            <span>SKU: {dynamicSku}</span>
            <span>{activeColor?.availabilityNote || (outOfStock ? 'Out of stock' : 'In stock')}</span>
          </div>
        </div>

        {/* Right Sticky Buy Box Panel (5/12) */}
        <div className="lg:col-span-5 min-w-0 p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-6">
            {/* Header & Rating */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-mono-tech uppercase tracking-widest text-[#E84C2B] font-semibold">
                  {details.brand}
                </span>
                <Badge variant={outOfStock ? 'danger' : 'success'}>
                  {outOfStock ? 'Out of Stock' : `${product.stock} in Stock`}
                </Badge>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141413] leading-tight">
                {product.name}
              </h1>
              <p className="mt-1.5 text-sm text-[#4A4A46] leading-snug">{details.tagline}</p>

              {typeof details.rating === 'number' && details.reviewCount ? (
                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs font-mono-tech">
                  <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#F7F6F2] border border-[#D6D4CC] text-[#141413] font-semibold">
                    <Star className="w-3.5 h-3.5 fill-[#E84C2B] text-[#E84C2B]" aria-hidden="true" />
                    <span>{details.rating.toFixed(1)}</span>
                  </div>
                  <a href="#reviews" className="text-[#4A4A46] hover:text-[#E84C2B] underline underline-offset-4">
                    {details.reviewCount} customer reviews
                  </a>
                </div>
              ) : null}
            </div>

            {/* Price Block */}
            <div className="py-4 border-y border-[#D6D4CC]">
              <div className="flex flex-wrap items-baseline gap-3">
                <p className="font-mono-tech text-3xl font-bold text-[#141413]">
                  {formatCurrency(product.price)}
                </p>
                {details.mrp && details.mrp > product.price && (
                  <>
                    <span className="font-mono-tech text-sm text-[#71716D] line-through">
                      M.R.P. {formatCurrency(details.mrp)}
                    </span>
                    <span className="px-2 py-0.5 bg-[#E84C2B] text-white text-[10px] font-mono-tech uppercase tracking-widest font-semibold">
                      Save {discountPct}%
                    </span>
                  </>
                )}
              </div>
              <p className="mt-1 text-[11px] font-mono-tech uppercase tracking-wider text-[#71716D]">
                Inclusive of all taxes · {details.shippingEstimate}
              </p>
            </div>

            {/* Colour Swatch Cards (Bellroy × Amazon Visual Thumbnails) */}
            <div>
              <div className="flex items-center justify-between text-xs font-mono-tech uppercase tracking-wider mb-2.5">
                <span className="text-[#71716D]">
                  Colour:{' '}
                  <strong className="text-[#141413]">{activeColor?.name}</strong>
                </span>
                <span className="text-[10px] text-[#71716D]">
                  {details.colors.length} Finishes
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {details.colors.map((color) => {
                  const selected = color.id === activeColor?.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => handleSelectColor(color.id)}
                      aria-pressed={selected}
                      className={`text-left border p-1.5 transition-all bg-white ${
                        selected
                          ? 'border-[#141413] ring-1 ring-[#141413]'
                          : 'border-[#D6D4CC] hover:border-[#71716D]'
                      }`}
                    >
                      <div className="relative aspect-[4/3] bg-[#EAE8E0] overflow-hidden mb-1.5">
                        <img
                          src={color.image}
                          alt={color.name}
                          className="w-full h-full object-cover"
                        />
                        {selected && (
                          <span className="absolute top-1 right-1 w-4 h-4 bg-[#E84C2B] text-white flex items-center justify-center">
                            <Check className="w-2.5 h-2.5" strokeWidth={3} />
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 shrink-0 border border-[#141413]/20"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span className="text-[10px] font-mono-tech font-medium text-[#141413] truncate">
                          {color.name}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Secondary Variant Selector (Size / Switch / Capacity / Case Size) */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tech uppercase tracking-wider mb-2.5">
                <span className="text-[#71716D]">
                  {details.optionLabel}:{' '}
                  <strong className="text-[#141413]">{activeOptionObj?.label}</strong>
                </span>
                {details.optionGuide && (
                  <span className="text-[10px] normal-case font-sans text-[#71716D]">
                    {details.optionGuide}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-2" role="group" aria-label={details.optionLabel}>
                {details.options.map((opt) => {
                  const selected = opt.value === selectedOption;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      disabled={!opt.available}
                      onClick={() => setSelectedOption(opt.value)}
                      aria-pressed={selected}
                      className={`px-3.5 py-2 border text-left transition-colors ${
                        selected
                          ? 'bg-[#141413] text-[#F7F6F2] border-[#141413]'
                          : 'bg-[#F7F6F2]/70 text-[#141413] border-[#D6D4CC] hover:border-[#141413]'
                      } disabled:opacity-40`}
                    >
                      <span className="block text-xs font-mono-tech font-semibold uppercase">
                        {opt.label}
                      </span>
                      {opt.note && (
                        <span
                          className={`block text-[10px] mt-0.5 ${
                            selected ? 'text-[#EAE8E0]' : 'text-[#71716D]'
                          }`}
                        >
                          {opt.note}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Primary CTAs */}
            <div className="pt-4 border-t border-dashed border-[#D6D4CC] space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono-tech uppercase tracking-wider text-[#4A4A46]">
                  Quantity
                </span>
                <div className="inline-flex items-center border border-[#141413]/30 bg-[#F7F6F2]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={outOfStock || quantity <= 1}
                    className="px-3.5 py-2 text-[#141413] hover:bg-[#EAE8E0] disabled:opacity-35"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-4 py-2 text-sm font-mono-tech font-semibold min-w-11 text-center">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                    disabled={outOfStock || quantity >= product.stock}
                    className="px-3.5 py-2 text-[#141413] hover:bg-[#EAE8E0] disabled:opacity-35"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <Button
                  size="lg"
                  disabled={outOfStock || cartMutating}
                  onClick={() => handleAddToCart(false)}
                  className="w-full"
                >
                  {outOfStock ? (
                    'Out of Stock'
                  ) : addedFeedback ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      Added to Bag
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                      Add to Bag
                    </>
                  )}
                </Button>

                <Button
                  size="lg"
                  variant="dark"
                  disabled={outOfStock || cartMutating}
                  onClick={() => handleAddToCart(true)}
                  className="w-full"
                >
                  Buy Now →
                </Button>
              </div>
            </div>

            {/* Pincode Delivery Checker */}
            <form
              onSubmit={handleCheckPincode}
              className="bg-[#F7F6F2] border border-[#D6D4CC] p-4 space-y-2.5"
            >
              <label
                htmlFor="pincode-check"
                className="flex items-center gap-1.5 text-[11px] font-mono-tech uppercase tracking-wider text-[#141413] font-semibold"
              >
                <MapPin className="w-3.5 h-3.5 text-[#E84C2B]" aria-hidden="true" />
                Check Delivery Timeline
              </label>
              <div className="flex gap-2">
                <input
                  id="pincode-check"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter 6-digit PIN"
                  className="flex-1 border border-[#D6D4CC] bg-white px-3 py-1.5 text-xs font-mono-tech focus:border-[#141413] focus:outline-none"
                />
                <Button type="submit" variant="secondary" size="sm">
                  Check
                </Button>
              </div>
              <p className="text-xs text-[#4A4A46]">{deliveryStatus}</p>
            </form>
          </div>

          {/* Service Guarantees Footer */}
          <div className="mt-6 pt-5 border-t border-[#D6D4CC] grid grid-cols-3 gap-3 text-[11px]">
            <div className="flex flex-col gap-1">
              <Truck className="w-4 h-4 text-[#E84C2B]" aria-hidden="true" />
              <span className="font-mono-tech uppercase font-semibold text-[#141413]">
                24–48h Dispatch
              </span>
              <span className="text-[#71716D]">Pan-India courier</span>
            </div>
            <div className="flex flex-col gap-1">
              <RotateCcw className="w-4 h-4 text-[#E84C2B]" aria-hidden="true" />
              <span className="font-mono-tech uppercase font-semibold text-[#141413]">
                14-Day Return
              </span>
              <span className="text-[#71716D]">Unused exchanges</span>
            </div>
            <div className="flex flex-col gap-1">
              <ShieldCheck className="w-4 h-4 text-[#E84C2B]" aria-hidden="true" />
              <span className="font-mono-tech uppercase font-semibold text-[#141413]">
                Razorpay Checkout
              </span>
              <span className="text-[#71716D]">UPI &amp; cards</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Explanation, Key Highlights & Technical Specification Table */}
      <section className="grid grid-cols-1 lg:grid-cols-12 border border-[#D6D4CC] bg-white">
        <div className="lg:col-span-6 min-w-0 p-6 sm:p-10 border-b lg:border-b-0 lg:border-r border-[#D6D4CC]">
          <span className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#71716D]">
            Overview
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-[#141413]">
            Product Overview
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4A4A46] leading-relaxed">
            {product.description}
          </p>

          <ul className="mt-6 space-y-3 border-t border-[#EAE8E0] pt-6">
            {details.highlights.map((bullet, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-[#141413]">
                <span className="w-5 h-5 bg-[#F7F6F2] border border-[#D6D4CC] text-[#E84C2B] font-mono-tech text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="leading-relaxed text-[#4A4A46]">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 min-w-0 p-6 sm:p-10 bg-[#F7F6F2]/40">
          <span className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#71716D]">
            Specifications
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-[#141413]">
            Technical Specifications
          </h2>

          <dl className="mt-6 border border-[#D6D4CC] bg-white divide-y divide-[#EAE8E0]">
            <div className="grid grid-cols-12 px-4 py-3 text-xs">
              <dt className="col-span-5 font-mono-tech uppercase tracking-wider text-[#71716D]">
                Selected Variant
              </dt>
              <dd className="col-span-7 font-semibold text-[#141413]">
                {activeColor?.name} · {activeOptionObj?.label}
              </dd>
            </div>
            <div className="grid grid-cols-12 px-4 py-3 text-xs">
              <dt className="col-span-5 font-mono-tech uppercase tracking-wider text-[#71716D]">
                Reference SKU
              </dt>
              <dd className="col-span-7 font-mono-tech text-[#141413]">{dynamicSku}</dd>
            </div>
            {details.specs.map((row) => (
              <div key={row.label} className="grid grid-cols-12 px-4 py-3 text-xs gap-2">
                <dt className="col-span-5 font-mono-tech uppercase tracking-wider text-[#71716D]">
                  {row.label}
                </dt>
                <dd className="col-span-7 text-[#141413] font-medium">{row.value}</dd>
              </div>
            ))}
            <div className="grid grid-cols-12 px-4 py-3 text-xs gap-2">
              <dt className="col-span-5 font-mono-tech uppercase tracking-wider text-[#71716D]">
                Return Policy
              </dt>
              <dd className="col-span-7 text-[#141413] font-medium">{details.returnPolicy}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Customer Reviews Section */}
      {details.reviews.length > 0 && (
        <section id="reviews" className="border border-[#D6D4CC] bg-white p-6 sm:p-10">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#D6D4CC]">
            <div>
              <span className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#71716D]">
                Customer Feedback
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#141413]">
                Customer Reviews{details.reviewCount ? ` (${details.reviewCount})` : ''}
              </h2>
            </div>
            {typeof details.rating === 'number' && (
              <div className="flex items-center gap-2 px-3.5 py-2 bg-[#F7F6F2] border border-[#D6D4CC] font-mono-tech text-xs font-bold text-[#141413]">
                <Star className="w-4 h-4 fill-[#E84C2B] text-[#E84C2B]" aria-hidden="true" />
                <span>{details.rating.toFixed(1)} OUT OF 5.0</span>
              </div>
            )}
          </div>

          <div className="mt-6 grid md:grid-cols-2 gap-4">
            {details.reviews.map((review) => (
              <article
                key={review.id}
                className="border border-[#D6D4CC] bg-[#F7F6F2]/50 p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-3.5 h-3.5 fill-[#E84C2B] text-[#E84C2B]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    {review.verified && (
                      <span className="text-[10px] font-mono-tech uppercase tracking-wider text-emerald-800 bg-emerald-950/8 border border-emerald-800/20 px-2 py-0.5">
                        Verified Purchase
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[#141413] leading-relaxed">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>

                <div className="pt-3 border-t border-[#D6D4CC] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-tech text-[#71716D]">
                  <span>
                    <strong className="text-[#141413]">{review.author}</strong> · {review.city}
                  </span>
                  <span>
                    {review.variantUsed} · {review.date}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Related Catalog Items */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D6D4CC] pb-4">
            <div>
              <span className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#71716D]">
                Catalog
              </span>
              <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#141413]">
                Related Products
              </h2>
            </div>
            <Link
              to="/products"
              className="text-xs font-mono-tech uppercase tracking-wider font-semibold text-[#141413] hover:text-[#E84C2B]"
            >
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#D6D4CC] border border-[#D6D4CC]">
            {relatedProducts.map((rel, idx) => (
              <ProductCard
                key={rel._id || rel.id}
                product={rel}
                index={idx}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
