// components/auth/ProtectedRoute.jsx
import { useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../../stores/authStore";

export default function ProtectedRoute({ children, allowedRoles = [] }) {
  const token = useAuthStore((s) => s.token);
  const user = useAuthStore((s) => s.user);
  const location = useLocation();

  // Prevent back navigation from dashboard
  useEffect(() => {
    const handlePopState = (e) => {
      // Replace current history entry to prevent back navigation
      window.history.pushState(null, "", window.location.href);
    };

    window.history.pushState(null, "", window.location.href);
    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  // Redirect to login if not authenticated
  if (!token) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  // Check role-based access if roles are specified
  if (allowedRoles.length > 0 && user?.role && !allowedRoles.includes(user.role)) {
    // Redirect to appropriate dashboard based on role
    const rolePath = user.role === "doctor" ? "/dashboard/doctor" : "/dashboard/patient";
    return <Navigate to={rolePath} replace />;
  }

  return children;
}

