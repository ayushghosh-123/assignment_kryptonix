import { useState, type MouseEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Plus, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../utils/formatters';
import { FALLBACK_PRODUCT_IMAGE } from '../utils/constants';
import { getProductExtendedDetails } from '../utils/productCatalogDetails';
import type { StoreProduct } from '../types/store';

interface ProductCardProps {
  product: StoreProduct;
  index?: number;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { user, addToCart, cartMutating, setCartDrawerOpen, showToast } = useApp();
  const navigate = useNavigate();
  const details = getProductExtendedDetails(product);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const activeColor = details.colors[selectedColorIdx];
  const primaryImage =
    selectedColorIdx > 0 && activeColor?.image
      ? activeColor.image
      : activeColor?.image || product.image || FALLBACK_PRODUCT_IMAGE;

  const [fallbackImage, setFallbackImage] = useState<string | null>(null);
  const displayedImage = fallbackImage || primaryImage;

  const productId = product._id || product.id || '';
  const outOfStock = product.stock <= 0;
  const lowStock = product.stock > 0 && product.stock <= 6;
  const discountPct =
    details.mrp && details.mrp > product.price
      ? Math.round(((details.mrp - product.price) / details.mrp) * 100)
      : 0;

  const handleProductClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!user) {
      e.preventDefault();
      navigate('/login', {
        state: {
          from: `/products/${productId}`,
          message: 'Please sign in to continue shopping.',
        },
      });
    }
  };

  const handleAdd = async () => {
    if (!user) {
      navigate('/login', {
        state: {
          from: '/cart',
          pendingProduct: product,
          message: 'Please sign in to continue shopping.',
        },
      });
      return;
    }

    const ok = await addToCart(product, 1);
    if (ok) {
      if (activeColor) {
        showToast(`Added "${product.name}" (${activeColor.name}) to bag`);
      }
      setJustAdded(true);
      setCartDrawerOpen(true);
      setTimeout(() => setJustAdded(false), 1400);
    }
  };

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="group bg-white flex flex-col justify-between h-full transition-colors"
    >
      <div>
        <div className="px-4 py-2.5 border-b border-[#EAE8E0] flex items-center justify-between text-[10px] font-mono-tech uppercase tracking-widest text-[#71716D]">
          <span>{product.category}</span>
          <span
            className={
              outOfStock
                ? 'text-rose-700 font-semibold'
                : lowStock
                  ? 'text-[#E84C2B] font-semibold'
                  : ''
            }
          >
            {outOfStock
              ? 'OUT OF STOCK'
              : lowStock
                ? `LOW STOCK · ${product.stock}`
                : `IN STOCK · ${product.stock}`}
          </span>
        </div>

        <Link
          to={`/products/${productId}`}
          onClick={handleProductClick}
          className="relative aspect-[4/5] bg-[#EAE8E0] overflow-hidden block"
        >
          <motion.img
            src={displayedImage}
            alt={`${product.name} in ${activeColor?.name || product.category}`}
            onError={() => setFallbackImage(FALLBACK_PRODUCT_IMAGE)}
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover"
          />

          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {outOfStock ? (
              <span className="px-2.5 py-1 bg-[#141413] text-[#F7F6F2] text-[10px] font-mono-tech uppercase tracking-widest">
                Out of Stock
              </span>
            ) : lowStock ? (
              <span className="px-2 py-0.5 bg-[#E84C2B] text-white text-[10px] font-mono-tech uppercase tracking-wider">
                Low Stock
              </span>
            ) : discountPct >= 15 ? (
              <span className="px-2 py-0.5 bg-[#141413] text-[#F7F6F2] text-[10px] font-mono-tech uppercase tracking-wider">
                {discountPct}% Off
              </span>
            ) : null}
          </div>

          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 w-8 h-8 bg-white/90 text-[#141413] border border-[#D6D4CC] flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200"
          >
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </Link>
      </div>

      <div className="p-4 flex flex-col flex-1 border-t border-[#EAE8E0]">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-[10px] font-mono-tech text-[#E84C2B] uppercase tracking-widest">
            {product.category}
          </span>
          {typeof details.rating === 'number' && (
            <span className="inline-flex items-center gap-1 text-[11px] font-mono-tech text-[#4A4A46]">
              <Star className="w-3 h-3 fill-[#E84C2B] text-[#E84C2B]" aria-hidden="true" />
              {details.rating.toFixed(1)}
            </span>
          )}
        </div>

        <Link
          to={`/products/${productId}`}
          onClick={handleProductClick}
          className="font-display text-[15px] font-semibold leading-snug text-[#141413] hover:text-[#E84C2B] line-clamp-2 transition-colors mb-2.5"
        >
          {product.name}
        </Link>

        {/* Interactive Color Swatches + Secondary Option Hint */}
        <div className="mb-3.5 space-y-1.5">
          <div className="flex items-center gap-1.5" role="group" aria-label={`Colour options for ${product.name}`}>
            {details.colors.map((color, idx) => {
              const active = idx === selectedColorIdx;
              return (
                <button
                  key={color.id}
                  type="button"
                  title={color.name}
                  aria-label={`Select colour ${color.name}`}
                  aria-pressed={active}
                  onClick={() => {
                    setFallbackImage(null);
                    setSelectedColorIdx(idx);
                  }}
                  className={`w-4 h-4 p-0.5 border transition-all ${
                    active ? 'border-[#141413] scale-110' : 'border-[#D6D4CC] hover:border-[#71716D]'
                  }`}
                >
                  <span
                    className="block w-full h-full"
                    style={{ backgroundColor: color.hex }}
                  />
                </button>
              );
            })}
            <span className="text-[10px] font-mono-tech text-[#71716D] ml-1 truncate">
              {activeColor?.name}
            </span>
          </div>
          <p className="text-[11px] font-mono-tech text-[#71716D]">
            {details.colors.length} {details.colors.length === 1 ? 'finish' : 'finishes'} · {details.options.length}{' '}
            {details.optionLabel.toLowerCase()}
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 pt-3 border-t border-[#EAE8E0]">
          <div className="flex items-baseline gap-1.5">
            <span className="text-sm font-mono-tech font-bold text-[#141413]">
              {formatCurrency(product.price)}
            </span>
            {details.mrp && details.mrp > product.price && (
              <span className="text-[11px] font-mono-tech text-[#71716D] line-through">
                {formatCurrency(details.mrp)}
              </span>
            )}
          </div>
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            disabled={outOfStock || cartMutating}
            onClick={handleAdd}
            aria-label={`Add ${product.name} to cart`}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[11px] font-mono-tech uppercase tracking-wider transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E84C2B] disabled:opacity-45 ${
              justAdded
                ? 'bg-emerald-800 text-white'
                : 'bg-[#141413] text-[#F7F6F2] hover:bg-[#E84C2B]'
            }`}
          >
            {outOfStock ? (
              'Sold Out'
            ) : justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                Added
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                Add
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
