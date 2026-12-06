import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import EmptyState from '../ui/EmptyState';

export default function AdminRoute() {
  const { user, authLoading } = useApp();
  const location = useLocation();

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <p className="text-xs font-mono-tech uppercase tracking-widest text-slate-600 animate-pulse">
          Verifying administrator session...
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate
        to="/"
        replace
        state={{
          from: `${location.pathname}${location.search}`,
        }}
      />
    );
  }

  if (user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F6F2] px-4">
        <EmptyState
          title="Administrator access required"
          description="Your account does not have permission to view the admin console."
          actionLabel="Back to Catalog"
          actionTo="/products"
        />
      </div>
    );
  }

  return <Outlet />;
}
