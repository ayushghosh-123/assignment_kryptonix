import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

export default function GuestRoute() {
  const { user, authLoading } = useApp();
  const location = useLocation();

  if (authLoading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#F7F6F2]">
        <p className="text-xs font-mono-tech uppercase tracking-widest text-[#71716D] animate-pulse">
          Checking authentication...
        </p>
      </div>
    );
  }

  if (user) {
    const from = location.state?.from;
    const safeFrom = from && from !== '/' && from !== '/login' && from !== '/register' ? from : null;
    const destination =
      safeFrom || (user.role === 'admin' ? '/admin' : '/products');
    return <Navigate to={destination} replace />;
  }

  return <Outlet />;
}
