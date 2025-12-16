// components/auth/AuthRoute.jsx
import { Navigate } from "react-router-dom";
import { useAuthStore } from "../../stores/authStore";

export default function AuthRoute({ children }) {
  const token = useAuthStore((s) => s.token);
  const user = useAuthStore((s) => s.user);

  // Redirect authenticated users to their dashboard
  if (token && user) {
    const role = user.role;
    let path = "/dashboard/patient";
    if (role === "doctor") path = "/dashboard/doctor";
    else if (role === "admin") path = "/admin";
    return <Navigate to={path} replace />;
  }

  return children;
}

