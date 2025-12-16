// pages/auth/Login.jsx
import React, { useMemo, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { useAuthStore } from "../../stores/authStore";
import API from "../../services/api";
import AuthLayout from "../../components/auth/AuthLayout";
import AuthRoute from "../../components/auth/AuthRoute";
import Input from "../../components/ui/Input";
import PasswordInput from "../../components/ui/PasswordInput";
import Button from "../../components/ui/Button";
import SocialButton from "../../components/auth/SocialButton";

export default function Login() {
  const navigate = useNavigate();
  const setToken = useAuthStore((s) => s.setToken);
  const setUser = useAuthStore((s) => s.setUser);
  const isSubmittingRef = useRef(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  
  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };
  
  const loginMutation = useMutation({
    mutationFn: async () => {
      const res = await API.post("/auth/login", form);
      return res.data;
    },
    retry: 0,
    onSuccess: (data) => {
      isSubmittingRef.current = false;
      if (!data.token) {
        setError(data.message || "Login failed");
        return;
      }
      setToken(data.token);
      setUser(data.user);
      const role = data.user?.role;
      let path = "/dashboard/patient";
      if (role === "doctor") path = "/dashboard/doctor";
      else if (role === "admin") path = "/admin";
      navigate(path, { replace: true });
    },
    onError: (err) => {
      isSubmittingRef.current = false;
      setError(err?.response?.data?.message || "Invalid credentials");
    },
  });
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Prevent multiple submissions
    if (isSubmittingRef.current || loginMutation.isLoading) {
      return;
    }
    
    setError("");
    isSubmittingRef.current = true;
    loginMutation.mutate();
  };
  const headerActions = useMemo(
    () => (
      <>
        <Link
          to="/help"
          className="px-4 py-2 rounded-full bg-white border border-indigo-600 text-indigo-600 text-sm font-medium hover:bg-indigo-50 transition"
        >
          Help Center
        </Link>
        <Link
          to="/auth/register"
          className="px-4 py-2 rounded-full bg-indigo-600 text-white text-sm font-medium shadow-md hover:shadow-lg transition"
        >
          Sign Up
        </Link>
      </>
    ),
    []
  );
  const heroAside = useMemo(
    () => (
      <div className="relative h-[600px] rounded-3xl overflow-hidden bg-gradient-to-br from-teal-600 to-teal-400">
        <img
          src="https://images.unsplash.com/photo-1583911860205-72f54060c6c4?auto=format&fit=crop&w=1400&q=80"
          alt="Modern lab"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute bottom-8 left-8 right-8 text-white">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-medium uppercase tracking-wide">
            Trusted Healthcare
          </span>
          <h3 className="mt-4 text-3xl font-bold leading-tight">
            Your health journey, streamlined.
          </h3>
          <p className="mt-2 text-base leading-relaxed">
            Securely access your medical records, schedule appointments, and communicate with your doctors all in one place.
          </p>
        </div>
      </div>
    ),
    []
  );
  return (
    <AuthRoute>
      <AuthLayout brand="MediCare" actions={headerActions} side={heroAside}>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Welcome Back</h1>
        <p className="text-sm text-slate-600 mt-2">
          Please enter your details to access your patient dashboard.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email or Username"
          value={form.email}
          onChange={(e) => updateField("email", e.target.value)}
          placeholder="e.g. jane.doe@email.com"
          required
        />
        <PasswordInput
          label="Password"
          value={form.password}
          onChange={(e) => updateField("password", e.target.value)}
          required
        />
        {error && <p className="text-sm text-red-600 -mt-2">{error}</p>}
        <div className="flex justify-end">
          <Link
            to="/auth/forgot-password"
            className="text-sm text-indigo-600 font-medium hover:underline"
          >
            Forgot Password?
          </Link>
        </div>
        <Button 
          type="submit" 
          disabled={loginMutation.isLoading || isSubmittingRef.current}
        >
          {loginMutation.isLoading || isSubmittingRef.current 
            ? "Logging in..." 
            : "Log In"}
        </Button>
      </form>
      <div className="my-6 flex items-center gap-3">
        <div className="flex-1 h-px bg-slate-200" />
        <span className="text-sm text-slate-500">Or continue with</span>
        <div className="flex-1 h-px bg-slate-200" />
      </div>
      <SocialButton text="Log in with Google" />
      <p className="mt-6 text-center text-sm text-slate-600">
        Don’t have an account?{" "}
        <Link to="/auth/register" className="text-indigo-600 font-medium">
          Sign up now
        </Link>
      </p>
      </AuthLayout>
    </AuthRoute>
  );
}