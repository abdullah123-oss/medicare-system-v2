import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../../services/api";
import { useAuthStore } from "../../stores/authStore";

export default function SocialLoginSuccess() {
  const navigate = useNavigate();
  const location = useLocation();
  const setToken = useAuthStore((s) => s.setToken);
  const setUser = useAuthStore((s) => s.setUser);

  const [status, setStatus] = useState("Finishing sign-in...");
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get("token");

    if (!token) {
      setError("Missing token from social login.");
      return;
    }

    const completeLogin = async () => {
      try {
        setToken(token);
        const res = await API.get("/auth/me");
        setUser(res.data);

        const role = res.data?.role;
        if (role === "doctor") navigate("/dashboard/doctor");
        else if (role === "admin") navigate("/admin");
        else navigate("/dashboard/patient");
      } catch (err) {
        setError("Unable to finalize login. Please try again.");
      }
    };

    completeLogin();
  }, [location.search, navigate, setToken, setUser]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-white">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md text-center border border-slate-100">
        <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
          ✓
        </div>
        <h1 className="text-xl font-semibold text-slate-900">Connecting your account</h1>
        <p className="text-sm text-slate-600 mt-2">
          {error ? error : status}
        </p>
      </div>
    </div>
  );
}
