import { Navigate } from "react-router-dom";
import { useAuthStore } from "../../modules/auth/store/auth.store";

export default function AuthRoute({ children }) {
  const { token, user, hydrated } = useAuthStore();

  if (!hydrated) return null;

  if (token && user) {
    return <Navigate to={`/dashboard/${user.role}`} replace />;
  }

  return children;
}
