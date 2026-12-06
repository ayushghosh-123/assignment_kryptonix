import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { productService } from '../services/productService';
import ProductCard from '../components/ProductCard';
import CardSkeleton from '../components/ui/CardSkeleton';
import EmptyState from '../components/ui/EmptyState';
import Button from '../components/ui/Button';
import { PRODUCT_CATEGORIES } from '../utils/constants';
import { SHOWCASE_PRODUCTS } from '../utils/showcaseData';
import type { StoreProduct } from '../types/store';

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [sort, setSort] = useState('-createdAt');
  const [page, setPage] = useState(1);

  const [products, setProducts] = useState<StoreProduct[]>([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, totalPages: 1 });
  const [isShowcaseMode, setIsShowcaseMode] = useState(false);
  const [loading, setLoading] = useState(true);

  const filterShowcaseProducts = useCallback(() => {
    let list = [...SHOWCASE_PRODUCTS];
    if (category !== 'All') {
      list = list.filter((p) => p.category === category);
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      );
    }
    if (minPrice !== '' && !Number.isNaN(Number(minPrice))) {
      list = list.filter((p) => p.price >= Number(minPrice));
    }
    if (maxPrice !== '' && !Number.isNaN(Number(maxPrice))) {
      list = list.filter((p) => p.price <= Number(maxPrice));
    }
    if (sort === 'price') list.sort((a, b) => a.price - b.price);
    if (sort === '-price') list.sort((a, b) => b.price - a.price);
    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
    setProducts(list);
    setPagination({ total: list.length, page: 1, totalPages: 1 });
    setIsShowcaseMode(true);
  }, [category, search, minPrice, maxPrice, sort]);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params: Record<string, string | number> = { page, limit: 8, sort };
      if (search.trim()) params.search = search.trim();
      if (category !== 'All') params.category = category;
      if (minPrice !== '') params.minPrice = minPrice;
      if (maxPrice !== '') params.maxPrice = maxPrice;

      const data = await productService.getProducts(params);
      if (data.products && data.products.length > 0) {
        setProducts(data.products);
        setPagination(data.pagination || { total: data.products.length, page: 1, totalPages: 1 });
        setIsShowcaseMode(false);
      } else if (!search.trim() && category === 'All' && minPrice === '' && maxPrice === '') {
        filterShowcaseProducts();
      } else {
        const allCheck = await productService.getProducts({ page: 1, limit: 1 });
        if ((allCheck.pagination?.total || 0) === 0) {
          filterShowcaseProducts();
        } else {
          setProducts([]);
          setPagination(data.pagination || { total: 0, page: 1, totalPages: 1 });
          setIsShowcaseMode(false);
        }
      }
    } catch {
      filterShowcaseProducts();
    } finally {
      setLoading(false);
    }
  }, [page, sort, search, category, minPrice, maxPrice, filterShowcaseProducts]);

  useEffect(() => {
    const timer = setTimeout(fetchProducts, 200);
    return () => clearTimeout(timer);
  }, [fetchProducts]);

  const handleCategoryChange = (nextCategory: string) => {
    setCategory(nextCategory);
    setPage(1);
    if (nextCategory === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', nextCategory);
    }
    setSearchParams(searchParams);
  };

  const hasFilters = Boolean(search.trim() || category !== 'All' || minPrice !== '' || maxPrice !== '');

  const resetAllFilters = () => {
    setSearch('');
    setMinPrice('');
    setMaxPrice('');
    handleCategoryChange('All');
  };

  return (
    <div className="bg-[#F7F6F2] min-h-full">
      <div className="border-b border-[#D6D4CC] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#71716D]">
              Catalog // All Objects
            </span>
            <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141413]">
              All Products
            </h1>
            <p className="text-xs font-mono-tech uppercase tracking-wider text-[#71716D] mt-2">
              {String(pagination.total).padStart(2, '0')}{' '}
              {pagination.total === 1 ? 'Product' : 'Products'} Available · GST Inclusive Pricing
              {isShowcaseMode ? ' · Studio Showcase' : ''}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
            <div className="relative w-full sm:w-60">
              <Search className="w-4 h-4 text-[#71716D] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <label className="sr-only" htmlFor="product-search">
                Search products
              </label>
              <input
                id="product-search"
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search products or specs..."
                className="w-full border border-[#D6D4CC] bg-[#F7F6F2]/60 pl-9 pr-3 py-2 text-sm focus:bg-white focus:border-[#141413] focus:outline-none"
              />
            </div>

            <div className="flex items-center border border-[#D6D4CC] bg-[#F7F6F2]/60 min-w-0">
              <input
                aria-label="Minimum price"
                type="number"
                min="0"
                value={minPrice}
                onChange={(e) => {
                  setMinPrice(e.target.value);
                  setPage(1);
                }}
                placeholder="Min ₹"
                className="w-22 sm:w-24 bg-transparent px-3 py-2 text-xs font-mono-tech focus:bg-white focus:outline-none"
              />
              <span className="text-[#71716D] text-xs">—</span>
              <input
                aria-label="Maximum price"
                type="number"
                min="0"
                value={maxPrice}
                onChange={(e) => {
                  setMaxPrice(e.target.value);
                  setPage(1);
                }}
                placeholder="Max ₹"
                className="w-22 sm:w-24 bg-transparent px-3 py-2 text-xs font-mono-tech focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex items-center border border-[#D6D4CC] bg-white px-2.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#71716D] mr-1.5" aria-hidden="true" />
              <label className="sr-only" htmlFor="product-sort">
                Sort products
              </label>
              <select
                id="product-sort"
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value);
                  setPage(1);
                }}
                className="bg-transparent py-2 text-xs font-mono-tech uppercase tracking-wider text-[#141413] focus:outline-none"
              >
                <option value="-createdAt">Newest</option>
                <option value="price">Price: Low → High</option>
                <option value="-price">Price: High → Low</option>
                <option value="name">Name: A → Z</option>
              </select>
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1 px-3 py-2 border border-[#D6D4CC] text-[11px] font-mono-tech uppercase tracking-wider text-[#E84C2B] hover:border-[#E84C2B] bg-white"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div
          className="flex flex-wrap items-center gap-2 pb-6 mb-8 border-b border-[#D6D4CC]"
          role="group"
          aria-label="Filter by category"
        >
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`px-4 py-1.5 text-[11px] font-mono-tech uppercase tracking-wider border transition-colors ${
                category === cat
                  ? 'bg-[#141413] text-[#F7F6F2] border-[#141413]'
                  : 'bg-white text-[#4A4A46] border-[#D6D4CC] hover:border-[#141413] hover:text-[#141413]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <CardSkeleton count={8} />
        ) : products.length === 0 ? (
          <EmptyState
            title="No matching products"
            description="Try adjusting your price range or clearing your selected category filter."
            actionLabel="Reset All Filters"
            onAction={resetAllFilters}
          />
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#D6D4CC] border border-[#D6D4CC]">
              {products.map((product, index) => (
                <ProductCard
                  key={product._id || product.id}
                  product={product}
                  index={(pagination.page - 1) * 8 + index}
                />
              ))}
            </div>

            {pagination.totalPages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-4">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Previous
                </Button>
                <span className="text-xs font-mono-tech uppercase tracking-wider text-[#4A4A46]">
                  Page {String(pagination.page).padStart(2, '0')} / {String(pagination.totalPages).padStart(2, '0')}
                </span>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={page >= pagination.totalPages}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
