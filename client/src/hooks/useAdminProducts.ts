import { useCallback, useEffect, useState } from 'react';
import { productService } from '../services/productService';
import type { StoreProduct } from '../types/store';

interface UseAdminProductsOptions {
  onSuccess?: (message: string) => void;
  onError?: (message: string) => void;
}

interface UseAdminProductsResult {
  products: StoreProduct[];
  loading: boolean;
  error: string | null;
  deleting: boolean;
  reload: () => Promise<void>;
  deleteProduct: (productId: string) => Promise<boolean>;
}

/**
 * Fetches and manages admin catalog products (listing and deletion).
 */
export function useAdminProducts({
  onSuccess,
  onError,
}: UseAdminProductsOptions = {}): UseAdminProductsResult {
  const [products, setProducts] = useState<StoreProduct[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<boolean>(false);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await productService.getProducts({ page: 1, limit: 100 });
      setProducts(data.products || []);
    } catch (err) {
      const msg = err instanceof Error ? err.message : (err as { message?: string })?.message;
      setError(msg || 'Failed to load products.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadProducts();
  }, [loadProducts]);

  const deleteProduct = useCallback(
    async (productId: string): Promise<boolean> => {
      if (!productId || deleting) return false;
      setDeleting(true);
      try {
        await productService.deleteProduct(productId);
        setProducts((prev) => prev.filter((p) => p._id !== productId));
        onSuccess?.('Product deleted successfully');
        return true;
      } catch (err) {
        const msg = err instanceof Error ? err.message : (err as { message?: string })?.message;
        onError?.(msg || 'Failed to delete product');
        return false;
      } finally {
        setDeleting(false);
      }
    },
    [deleting, onSuccess, onError]
  );

  return { products, loading, error, deleting, reload: loadProducts, deleteProduct };
}
