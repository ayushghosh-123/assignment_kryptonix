import { useCallback, useEffect, useState } from 'react';
import { productService } from '../services/productService';
import { SHOWCASE_PRODUCTS } from '../utils/showcaseData';
import type { StoreProduct } from '../types/store';

interface ProductsFilterParams {
  page: number;
  sort: string;
  search: string;
  category: string;
  minPrice: string;
  maxPrice: string;
  limit?: number;
}

interface ProductsPagination {
  total: number;
  page: number;
  totalPages: number;
}

interface UseProductsResult {
  products: StoreProduct[];
  pagination: ProductsPagination;
  loading: boolean;
}

/**
 * Fetches paginated & filtered catalog products with showcase fallback when the database is empty.
 */
export function useProducts({
  page,
  sort,
  search,
  category,
  minPrice,
  maxPrice,
  limit = 8,
}: ProductsFilterParams): UseProductsResult {
  const [products, setProducts] = useState<StoreProduct[]>([]);
  const [pagination, setPagination] = useState<ProductsPagination>({
    total: 0,
    page: 1,
    totalPages: 1,
  });
  const [loading, setLoading] = useState<boolean>(true);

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
  }, [category, search, minPrice, maxPrice, sort]);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params: Record<string, string | number> = { page, limit, sort };
      if (search.trim()) params.search = search.trim();
      if (category !== 'All') params.category = category;
      if (minPrice !== '') params.minPrice = minPrice;
      if (maxPrice !== '') params.maxPrice = maxPrice;

      const data = await productService.getProducts(params);
      if (data.products && data.products.length > 0) {
        setProducts(data.products);
        setPagination(data.pagination || { total: data.products.length, page: 1, totalPages: 1 });
      } else if (!search.trim() && category === 'All' && minPrice === '' && maxPrice === '') {
        filterShowcaseProducts();
      } else {
        const allCheck = await productService.getProducts({ page: 1, limit: 1 });
        if ((allCheck.pagination?.total || 0) === 0) {
          filterShowcaseProducts();
        } else {
          setProducts([]);
          setPagination(data.pagination || { total: 0, page: 1, totalPages: 1 });
        }
      }
    } catch {
      filterShowcaseProducts();
    } finally {
      setLoading(false);
    }
  }, [page, limit, sort, search, category, minPrice, maxPrice, filterShowcaseProducts]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchProducts();
    }, 200);
    return () => clearTimeout(timer);
  }, [fetchProducts]);

  return { products, pagination, loading };
}
