import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { productService } from '../../services/productService';
import { formatCurrency } from '../../utils/formatters';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import EmptyState from '../../components/ui/EmptyState';
import ErrorState from '../../components/ui/ErrorState';
import type { StoreProduct } from '../../types/store';

export default function AdminProductsPage() {
  const { showToast } = useApp();
  const [products, setProducts] = useState<StoreProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [productToDelete, setProductToDelete] = useState<StoreProduct | null>(null);
  const [deleting, setDeleting] = useState(false);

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
    loadProducts();
  }, [loadProducts]);

  const handleDelete = async () => {
    if (!productToDelete?._id || deleting) return;
    setDeleting(true);
    try {
      await productService.deleteProduct(productToDelete._id);
      setProducts((prev) => prev.filter((p) => p._id !== productToDelete._id));
      showToast('Product deleted successfully');
      setProductToDelete(null);
    } catch (err) {
      const msg = err instanceof Error ? err.message : (err as { message?: string })?.message;
      showToast(msg || 'Failed to delete product', 'error');
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return <div className="h-64 bg-white border border-[#D6D4CC] animate-pulse" />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={loadProducts} />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#D6D4CC]">
        <div>
          <span className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#71716D]">
            Catalog Inventory
          </span>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#141413]">
            Product Management
          </h1>
          <p className="text-xs font-mono-tech uppercase tracking-wider text-[#71716D] mt-1">
            {String(products.length).padStart(2, '0')} Active {products.length === 1 ? 'Product' : 'Products'}
          </p>
        </div>
        <Link to="/admin/products/new">
          <Button>
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            Add Product
          </Button>
        </Link>
      </div>

      {products.length === 0 ? (
        <EmptyState
          title="No products in catalog"
          description="Create your first product release to publish it to the storefront."
          actionLabel="Create Product"
          actionTo="/admin/products/new"
        />
      ) : (
        <div className="bg-white border border-[#D6D4CC] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F7F6F2] text-[#71716D] text-[10px] font-mono-tech uppercase tracking-widest border-b border-[#D6D4CC]">
                <tr>
                  <th className="px-6 py-3">Product</th>
                  <th className="px-6 py-3">Category</th>
                  <th className="px-6 py-3">Price</th>
                  <th className="px-6 py-3">Stock</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE8E0]">
                {products.map((product) => (
                  <tr key={product._id} className="hover:bg-[#F7F6F2]/60 transition-colors">
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-3.5">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-11 h-12 object-cover bg-[#EAE8E0] border border-[#D6D4CC] shrink-0"
                        />
                        <span className="font-semibold text-[#141413] line-clamp-1">
                          {product.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-3.5 text-xs font-mono-tech uppercase tracking-wider text-[#4A4A46]">
                      {product.category}
                    </td>
                    <td className="px-6 py-3.5 font-mono-tech font-semibold text-[#141413]">
                      {formatCurrency(product.price)}
                    </td>
                    <td className="px-6 py-3.5">
                      <Badge variant={product.stock > 0 ? 'success' : 'danger'}>
                        {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                      </Badge>
                    </td>
                    <td className="px-6 py-3.5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-4">
                        <Link
                          to={`/admin/products/${product._id}/edit`}
                          className="inline-flex items-center gap-1 text-xs font-mono-tech uppercase tracking-wider text-[#141413] hover:text-[#E84C2B] font-semibold"
                        >
                          <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                          Edit
                        </Link>
                        <button
                          type="button"
                          onClick={() => setProductToDelete(product)}
                          className="inline-flex items-center gap-1 text-xs font-mono-tech uppercase tracking-wider text-rose-700 hover:underline font-semibold"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(productToDelete)}
        title="Delete product?"
        message={`Are you sure you want to delete "${productToDelete?.name}"? This action cannot be undone.`}
        confirmLabel={deleting ? 'Deleting...' : 'Delete Product'}
        onConfirm={handleDelete}
        onCancel={() => setProductToDelete(null)}
      />
    </div>
  );
}
