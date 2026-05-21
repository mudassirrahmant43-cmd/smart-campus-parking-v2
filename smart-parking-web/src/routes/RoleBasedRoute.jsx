import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const RoleBasedRoute = ({ allowedRoles }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <div className="h-screen w-screen flex items-center justify-center text-brand-primary">Loading...</div>;
  }

  return allowedRoles.includes(user?.role) ? <Outlet /> : <Navigate to="/dashboard" replace />;
};
