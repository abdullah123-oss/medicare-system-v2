import React, { useMemo, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import AuthLayout from "../../components/auth/AuthLayout";
import AuthRoute from "../../components/auth/AuthRoute";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import API from "../../services/api";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const isSubmittingRef = useRef(false);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const mutation = useMutation({
    mutationFn: async () => {
      const res = await API.post("/auth/forgot-password", { email });
      return res.data;
    },
    onSuccess: (data) => {
      isSubmittingRef.current = false;
      setMessage(data?.message || "Reset code sent to your email.");
      setError("");
      navigate("/auth/reset-password", { state: { email }, replace: true });
    },
    onError: (err) => {
      isSubmittingRef.current = false;
      setMessage("");
      setError(err?.response?.data?.message || "Unable to send reset code");
    },
  });

  const actions = useMemo(
    () => (
      <div className="flex items-center gap-4 text-sm text-slate-600">
        <Link to="/home" className="hover:text-slate-900">
          Home
        </Link>
        <Link to="/services" className="hover:text-slate-900">
          Services
        </Link>
        <Link to="/doctors" className="hover:text-slate-900">
          Doctors
        </Link>
        <Link to="/contact" className="hover:text-slate-900">
          Contact
        </Link>
        <Link to="/auth/login" className="font-semibold text-[#3B5CCC]">
          Log In
        </Link>
        <Link
          to="/appointments"
          className="px-4 py-2 rounded-full bg-[#3B5CCC] text-white font-semibold shadow-md hover:shadow-lg"
        >
          Book Appointment
        </Link>
      </div>
    ),
    []
  );

  const side = useMemo(
    () => (
      <div className="relative h-full rounded-2xl overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1582719478248-54e9f2b55c83?auto=format&fit=crop&w=1200&q=80"
          alt="Hospital corridor"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#1F3478]/80 via-[#1F3478]/50 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl p-4 text-white max-w-sm">
            <h3 className="text-lg font-semibold">Secure Patient Portal</h3>
            <p className="text-sm text-white/80 mt-2">
              Access appointments, prescriptions, and records securely with industry-standard encryption.
            </p>
          </div>
        </div>
      </div>
    ),
    []
  );

  return (
    <AuthRoute>
      <AuthLayout brand="HealthPortal" actions={actions} side={side}>
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 mb-6"
        type="button"
      >
        <span className="text-lg">←</span> Back to Login
      </button>

      <h1 className="text-3xl font-bold text-slate-900">Forgot Password?</h1>
      <p className="text-sm text-slate-600 mt-2">
        Don’t worry, it happens. Enter your registered email below and we’ll send reset instructions.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (isSubmittingRef.current || mutation.isLoading) return;
          setMessage("");
          setError("");
          isSubmittingRef.current = true;
          mutation.mutate();
        }}
        className="mt-6 space-y-4"
      >
        <Input
          label="Email Address"
          placeholder="name@example.com"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <p className="text-xs text-slate-500 -mt-2">
          We’ll send a 6-digit code to verify your identity.
        </p>

        {error && <p className="text-sm text-red-600">{error}</p>}
        {message && <p className="text-sm text-emerald-600">{message}</p>}

        <Button 
          type="submit" 
          disabled={mutation.isLoading || isSubmittingRef.current} 
          className="w-full"
        >
          {mutation.isLoading || isSubmittingRef.current 
            ? "Sending reset link..." 
            : "Send Reset Link"}
        </Button>
      </form>

      <p className="mt-8 text-sm text-slate-600">
        Need help?{" "}
        <Link to="/support" className="text-[#3B5CCC] font-semibold">
          Contact Support
        </Link>
      </p>
      </AuthLayout>
    </AuthRoute>
  );
}
