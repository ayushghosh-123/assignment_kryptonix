import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { productService } from '../../services/productService';
import Button from '../../components/ui/Button';
import ErrorState from '../../components/ui/ErrorState';
import { FALLBACK_PRODUCT_IMAGE, PRODUCT_CATEGORIES } from '../../utils/constants';

export default function AdminProductFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { showToast } = useApp();

  const [form, setForm] = useState({
    name: '',
    price: '',
    category: 'Electronics',
    stock: '',
    image: '',
    description: '',
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(isEdit);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isEdit || !id) return;
    let active = true;
    const loadProduct = async () => {
      setLoading(true);
      try {
        const data = await productService.getProductById(id);
        if (!active) return;
        const p = data.product;
        setForm({
          name: p.name || '',
          price: String(p.price ?? ''),
          category: p.category || 'Electronics',
          stock: String(p.stock ?? ''),
          image: p.image || '',
          description: p.description || '',
        });
      } catch (err) {
        if (active) {
          const msg = err instanceof Error ? err.message : (err as { message?: string })?.message;
          setLoadError(msg || 'Failed to load product.');
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    loadProduct();
    return () => {
      active = false;
    };
  }, [id, isEdit]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = 'Name must be at least 2 characters.';
    if (Number(form.price) <= 0 || Number.isNaN(Number(form.price))) {
      next.price = 'Enter a valid price greater than 0.';
    }
    if (Number(form.stock) < 0 || !Number.isInteger(Number(form.stock))) {
      next.stock = 'Enter a non-negative integer for stock.';
    }
    if (!imageFile && !/^https?:\/\/.+/.test(form.image.trim())) {
      next.image = 'Provide a valid http/https image URL or upload an image file.';
    }
    if (form.description.trim().length < 5) {
      next.description = 'Description must be at least 5 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting || !validate()) return;

    setSubmitting(true);
    setServerError('');

    try {
      let payload: FormData | Record<string, unknown>;
      if (imageFile) {
        const formData = new FormData();
        formData.append('name', form.name.trim());
        formData.append('price', form.price);
        formData.append('category', form.category);
        formData.append('stock', form.stock);
        formData.append('description', form.description.trim());
        formData.append('image', imageFile);
        payload = formData;
      } else {
        payload = {
          name: form.name.trim(),
          price: Number(form.price),
          category: form.category,
          stock: Number(form.stock),
          image: form.image.trim(),
          description: form.description.trim(),
        };
      }

      if (isEdit && id) {
        await productService.updateProduct(id, payload);
        showToast('Product updated successfully');
      } else {
        await productService.createProduct(payload);
        showToast('Product created successfully');
      }
      navigate('/admin/products');
    } catch (err) {
      const msg = err instanceof Error ? err.message : (err as { message?: string })?.message;
      setServerError(msg || 'Failed to save product.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="max-w-3xl h-96 bg-white border border-[#D6D4CC] animate-pulse" />;
  }

  if (loadError) {
    return <ErrorState message={loadError} />;
  }

  const inputClass =
    'w-full border border-[#D6D4CC] bg-[#F7F6F2]/50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#141413] focus:outline-none';
  const previewUrl = imageFile ? URL.createObjectURL(imageFile) : form.image.trim() || FALLBACK_PRODUCT_IMAGE;

  return (
    <div className="max-w-4xl">
      <Link
        to="/admin/products"
        className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#4A4A46] hover:text-[#E84C2B]"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        Back to Products
      </Link>

      <div className="mt-4 pb-6 mb-6 border-b border-[#D6D4CC]">
        <span className="text-[10px] font-mono-tech uppercase tracking-widest text-[#E84C2B]">
          CATALOG // {isEdit ? 'EDIT RECORD' : 'NEW RELEASE'}
        </span>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#141413]">
          {isEdit ? 'Edit Product' : 'Create New Product'}
        </h1>
      </div>

      {serverError && (
        <div role="alert" className="mb-5 bg-rose-50 border border-rose-800/30 p-3.5 text-xs text-rose-800">
          {serverError}
        </div>
      )}

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-8 bg-white border border-[#D6D4CC] p-6 sm:p-8 space-y-5"
          noValidate
        >
          <div>
            <label htmlFor="prod-name" className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#4A4A46] mb-1">
              Product Name
            </label>
            <input
              id="prod-name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Heavyweight Merino Overshirt"
              className={inputClass}
            />
            {errors.name && <p className="mt-1 text-xs text-rose-700">{errors.name}</p>}
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="prod-price" className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#4A4A46] mb-1">
                Price (INR)
              </label>
              <input
                id="prod-price"
                type="number"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className={inputClass}
              />
              {errors.price && <p className="mt-1 text-xs text-rose-700">{errors.price}</p>}
            </div>

            <div>
              <label htmlFor="prod-stock" className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#4A4A46] mb-1">
                Stock Units
              </label>
              <input
                id="prod-stock"
                type="number"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                className={inputClass}
              />
              {errors.stock && <p className="mt-1 text-xs text-rose-700">{errors.stock}</p>}
            </div>

            <div>
              <label htmlFor="prod-category" className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#4A4A46] mb-1">
                Category
              </label>
              <select
                id="prod-category"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className={inputClass}
              >
                {PRODUCT_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="prod-image" className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#4A4A46]">
              Image URL (or upload file below)
            </label>
            <input
              id="prod-image"
              type="url"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              placeholder="https://images.unsplash.com/..."
              className={inputClass}
            />
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => setImageFile(e.target.files?.[0] || null)}
              className="block w-full text-xs text-[#4A4A46] file:mr-3 file:py-2 file:px-3.5 file:border file:border-[#D6D4CC] file:bg-[#F7F6F2] file:text-[11px] file:font-mono-tech file:uppercase file:tracking-wider file:text-[#141413] hover:file:bg-[#EAE8E0]"
            />
            {errors.image && <p className="mt-1 text-xs text-rose-700">{errors.image}</p>}
          </div>

          <div>
            <label htmlFor="prod-desc" className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#4A4A46] mb-1">
              Description &amp; Material Specs
            </label>
            <textarea
              id="prod-desc"
              rows={4}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className={inputClass}
            />
            {errors.description && <p className="mt-1 text-xs text-rose-700">{errors.description}</p>}
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-[#EAE8E0]">
            <Button type="submit" disabled={submitting}>
              <Save className="w-3.5 h-3.5" aria-hidden="true" />
              {submitting ? 'Saving...' : isEdit ? 'Save Changes' : 'Create Product'}
            </Button>
            <Link to="/admin/products">
              <Button variant="secondary">Cancel</Button>
            </Link>
          </div>
        </form>

        <aside className="lg:col-span-4 bg-white border border-[#D6D4CC] p-4 space-y-3">
          <p className="text-[10px] font-mono-tech uppercase tracking-widest text-[#71716D]">
            CARD PREVIEW
          </p>
          <div className="aspect-[4/5] bg-[#EAE8E0] border border-[#D6D4CC] overflow-hidden">
            <img
              src={previewUrl}
              alt={form.name || 'Product preview'}
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-xs font-mono-tech text-[#4A4A46] line-clamp-1">
            {form.name || 'Untitled Edition'}
          </p>
        </aside>
      </div>
    </div>
  );
}
