import { useCallback, useEffect, useState } from 'react';
import { productService } from '../services/productService';
import { SHOWCASE_PRODUCTS } from '../utils/showcaseData';
import type { StoreProduct } from '../types/store';

interface UseProductDetailResult {
  product: StoreProduct | null;
  relatedProducts: StoreProduct[];
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
}

/**
 * Fetches a single product and its related catalog items by product ID.
 */
export function useProductDetail(productId?: string): UseProductDetailResult {
  const [product, setProduct] = useState<StoreProduct | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<StoreProduct[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadProduct = useCallback(async () => {
    if (!productId) return;
    setLoading(true);
    setError(null);

    const showcaseMatch = SHOWCASE_PRODUCTS.find((p) => p._id === productId);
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
        productService.getProductById(productId),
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
  }, [productId]);

  useEffect(() => {
    void loadProduct();
  }, [loadProduct]);

  return { product, relatedProducts, loading, error, reload: loadProduct };
}
