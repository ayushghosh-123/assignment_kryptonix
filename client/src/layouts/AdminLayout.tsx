import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  ClipboardList,
  LayoutDashboard,
  Package,
  PlusSquare,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function AdminLayout() {
  const { toast } = useApp();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-2.5 text-xs font-mono-tech uppercase tracking-wider border-l-2 transition-colors ${
      isActive
        ? 'bg-[#1F1F1D] text-white border-[#E84C2B]'
        : 'text-[#9E9C95] border-transparent hover:bg-[#1C1C1A] hover:text-[#F7F6F2]'
    }`;

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#F7F6F2] text-[#141413]">
      <aside className="w-full md:w-64 bg-[#141413] text-[#F7F6F2] flex flex-col shrink-0 border-r border-[#2D2D2A]">
        <div className="h-16 px-5 flex items-center justify-between border-b border-[#2D2D2A]">
          <Link to="/admin" className="font-display font-bold text-base tracking-tight flex items-center gap-2.5">
            <span className="w-7 h-7 bg-[#E84C2B] text-white flex items-center justify-center text-xs font-mono-tech">
              P/
            </span>
            <span>PATTERN // OPS</span>
          </Link>
        </div>

        <div className="px-4 pt-5 pb-2">
          <p className="text-[10px] font-mono-tech uppercase tracking-widest text-[#71716D]">
            Operations Console
          </p>
        </div>

        <nav className="py-2 space-y-1 flex-1" aria-label="Admin navigation">
          <NavLink to="/admin" end className={linkClass}>
            <LayoutDashboard className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            Dashboard
          </NavLink>
          <NavLink to="/admin/products" className={linkClass}>
            <Package className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            Products
          </NavLink>
          <NavLink to="/admin/products/new" className={linkClass}>
            <PlusSquare className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            Add Product
          </NavLink>
          <NavLink to="/admin/orders" className={linkClass}>
            <ClipboardList className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            Orders
          </NavLink>
        </nav>

        <div className="p-4 border-t border-[#2D2D2A]">
          <Link
            to="/products"
            className="flex items-center justify-center gap-2 w-full px-3 py-2.5 border border-[#2D2D2A] bg-[#1C1C1A] text-xs font-mono-tech uppercase tracking-wider text-[#F7F6F2] hover:border-[#E84C2B] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Back to Catalog
          </Link>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-[#D6D4CC] px-6 flex items-center justify-between">
          <p className="text-xs font-mono-tech uppercase tracking-widest text-[#71716D]">
            Studio Inventory &amp; Fulfillment Management
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-wider font-semibold text-[#141413] hover:text-[#E84C2B] transition-colors"
          >
            Live Storefront
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </header>

        {toast && (
          <div
            role="status"
            aria-live="polite"
            className={`fixed bottom-5 right-5 z-50 px-4 py-3 shadow-lg text-xs font-mono-tech uppercase tracking-wider border ${
              toast.type === 'error'
                ? 'bg-[#E84C2B] text-white border-[#C83718]'
                : 'bg-[#141413] text-[#F7F6F2] border-[#2D2D2A]'
            }`}
          >
            {toast.message}
          </div>
        )}

        <main className="p-6 lg:p-8 max-w-7xl w-full mx-auto flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
