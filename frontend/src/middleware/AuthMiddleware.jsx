import { Navigate, useLocation } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import { useStores } from '../stores/StoreContext.jsx';

/**
 * Protected Route component that checks if user is authenticated
 * Redirects to login if not authenticated
 */
export const ProtectedRoute = observer(({ children , requiredRole }) => {
  const { authStore, uiStore } = useStores();
  const location = useLocation();

  if (authStore.loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (!authStore.isAuthenticated) {
    // Redirect to login page but save the location they were trying to access
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requiredRole && authStore.role !== requiredRole) {
    // Redirect to dashboard if role is not matched
    // Show notification for role mismatch
    uiStore.addNotification(`Access denied. Required role: ${requiredRole}`, 'error');
    return <Navigate to="/dashboard" replace />;

  }

  return children;
});

/**
 * Public Route component that redirects to dashboard if already authenticated
 * Used for login/register pages
 */
export const PublicRoute = observer(({ children }) => {
  const { authStore } = useStores();
  
  if (authStore.loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (authStore.isAuthenticated) {
    // Redirect to role-specific dashboard
    switch (authStore.user?.role) {
      case 'patient':
        return <Navigate to="/patient/dashboard" replace />;
      case 'doctor':
        return <Navigate to="/doctor/dashboard" replace />;
      case 'hospital':
        return <Navigate to="/hospital/dashboard" replace />;
      default:
        return <Navigate to="/dashboard" replace />;
    }
  }

  return children;
});
