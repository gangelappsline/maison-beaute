import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { Spinner } from '@/components/ui/Feedback';
import { useAuth } from '@/context/AuthContext';

export function ProtectedRoute({ adminOnly = false }: { adminOnly?: boolean }) {
  const { user, loading, isAdmin } = useAuth();
  const location = useLocation();

  if (loading) return <div className="min-h-screen bg-ivory pt-32"><Spinner label="Preparando tu experiencia…" /></div>;
  if (!user) return <Navigate to="/login" replace state={{ from: `${location.pathname}${location.search}` }} />;
  if (adminOnly && !isAdmin) return <Navigate to="/cuenta" replace />;
  return <Outlet />;
}
