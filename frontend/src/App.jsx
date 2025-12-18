import { useEffect } from "react";
import AppRoutes from "./Routes/AppRoutes";
import { useAuthStore } from "./modules/auth/store/auth.store";

export default function App() {
  const initializeAuth = useAuthStore((s) => s.initializeAuth);

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  return <AppRoutes />;
}
