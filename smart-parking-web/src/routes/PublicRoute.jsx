import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const PublicRoute = () => {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) {
    return <div className="h-screen w-screen flex items-center justify-center text-brand-primary">Loading...</div>;
  }

  // Redirect to dashboard if already logged in
  if (isAuthenticated && user) {
    if (user.role === 'Admin') return <Navigate to="/admin" replace />;
    if (user.role === 'Security') return <Navigate to="/security" replace />;
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};
