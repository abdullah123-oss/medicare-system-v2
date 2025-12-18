import { Navigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../../modules/auth/store/auth.store";

export default function ProtectedRoute({ children, allowedRoles = [] }) {
  const { token, user, hydrated } = useAuthStore();
  const location = useLocation();

  if (!hydrated) return null; // or loader

  if (!token || !user) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Navigate to={`/dashboard/${user.role}`} replace />;
  }

  return children;
}
