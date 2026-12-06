import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

export default function ProtectedRoute() {
  const { user, authLoading, loggingOut } = useApp();
  const location = useLocation();

  if (authLoading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#F7F6F2]">
        <p className="text-xs font-mono-tech uppercase tracking-widest text-[#71716D] animate-pulse">
          Verifying session...
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate
        to="/"
        replace
        state={
          loggingOut
            ? null
            : { from: `${location.pathname}${location.search}` }
        }
      />
    );
  }

  return <Outlet />;
}
