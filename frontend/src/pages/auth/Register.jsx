// pages/auth/Register.jsx
import React, { useMemo, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import API from "../../services/api";
import AuthLayout from "../../components/auth/AuthLayout";
import AuthRoute from "../../components/auth/AuthRoute";
import Input from "../../components/ui/Input";
import PasswordInput from "../../components/ui/PasswordInput";
import Button from "../../components/ui/Button";
import SocialButton from "../../components/auth/SocialButton";

export default function Register() {
  const navigate = useNavigate();
  const isSubmittingRef = useRef(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "patient",
  });
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  
  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key === "password") checkPasswordStrength(value);
  };
  
  const checkPasswordStrength = (pass) => {
    if (pass.length < 8) {
      setPasswordError("Password is too weak");
    } else {
      setPasswordError("");
    }
  };
  
  const registerMutation = useMutation({
    mutationFn: async () => {
      const res = await API.post("/auth/register", form);
      return res.data;
    },
    retry: 0,
    onSuccess: (data) => {
      isSubmittingRef.current = false;
      if (data.message?.includes("OTP")) {
        navigate("/auth/verify-otp", {
          state: { email: form.email },
          replace: true,
        });
      } else {
        setError(data.message || "Registration failed");
      }
    },
    onError: (err) => {
      isSubmittingRef.current = false;
      setError(err?.response?.data?.message || "Something went wrong during registration");
    },
  });
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Prevent multiple submissions
    if (isSubmittingRef.current || registerMutation.isLoading) {
      return;
    }
    
    setError("");
    
    // Validation
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (!agree) {
      setError("You must agree to the terms");
      return;
    }
    if (passwordError) {
      setError("Please fix password errors");
      return;
    }
    
    // Set submitting flag and submit
    isSubmittingRef.current = true;
    registerMutation.mutate();
  };
  const headerActions = useMemo(
    () => (
      <>
        <Link to="/home" className="text-sm text-slate-600 hover:text-slate-900">
          Home
        </Link>
        <Link to="/doctors" className="text-sm text-slate-600 hover:text-slate-900">
          Doctors
        </Link>
        <Link to="/services" className="text-sm text-slate-600 hover:text-slate-900">
          Services
        </Link>
        <Link to="/contact" className="text-sm text-slate-600 hover:text-slate-900">
          Contact
        </Link>
        <Link
          to="/auth/login"
          className="px-4 py-2 rounded-full bg-indigo-600 text-white text-sm font-medium shadow-md hover:shadow-lg transition"
        >
          Log In
        </Link>
      </>
    ),
    []
  );
  const sideContent = useMemo(
    () => (
      <div className="grid gap-6 h-full">
        <div className="rounded-xl bg-blue-50 p-6">
          <div className="w-10 h-10 rounded-full bg-white text-indigo-600 flex items-center justify-center mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 11V9m0 0a3 3 0 00-3-3H9m6 3a3 3 0 013-3h0m-3 3a3 3 0 01-3 3m3-3h0"
              />
            </svg>
          </div>
          <h4 className="text-lg font-semibold text-slate-900">Secure & Private</h4>
          <p className="text-sm text-slate-600 mt-1">
            Your health data is encrypted and protected with industry-leading security standards. We prioritize your privacy.
          </p>
        </div>
        <div className="rounded-xl bg-blue-50 p-6">
          <div className="w-10 h-10 rounded-full bg-white text-indigo-600 flex items-center justify-center mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
          <h4 className="text-lg font-semibold text-slate-900">Easy Scheduling</h4>
          <p className="text-sm text-slate-600 mt-1">
            Book appointments with top specialists in seconds. Get reminders and manage your calendar effortlessly.
          </p>
        </div>
        <div className="rounded-xl overflow-hidden relative h-40">
          <img
            src="https://images.unsplash.com/photo-1582719478248-54e9f2b55c83?auto=format&fit=crop&w=900&q=80"
            alt="Medical record"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-indigo-800/70 to-transparent" />
          <div className="absolute bottom-4 left-4 text-white text-lg font-semibold">
            Join 10,000+ patients today
          </div>
        </div>
      </div>
    ),
    []
  );
  return (
    <AuthRoute>
      <AuthLayout brand="MediCare" actions={headerActions} side={sideContent}>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Create your account</h1>
        <p className="text-sm text-slate-600 mt-2">
          Join our portal to manage appointments, access prescriptions, and connect with your healthcare providers efficiently.
        </p>
      </div>
      <SocialButton text="Register with Google" />
      <div className="my-6 flex items-center gap-3 text-sm uppercase text-slate-500 font-medium">
        <div className="flex-1 h-px bg-slate-200" />
        <span>or register with email</span>
        <div className="flex-1 h-px bg-slate-200" />
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name"
          value={form.name}
          onChange={(e) => updateField("name", e.target.value)}
          placeholder="Enter your full name"
          required
        />
        <Input
          label="Email Address"
          value={form.email}
          onChange={(e) => updateField("email", e.target.value)}
          placeholder="name@example.com"
          type="email"
          required
        />
        <Input
          label="Phone Number"
          value={form.phone}
          onChange={(e) => updateField("phone", e.target.value)}
          placeholder="+1 (555) 000-0000"
          required
        />
        <PasswordInput
          label="Password"
          value={form.password}
          onChange={(e) => updateField("password", e.target.value)}
          error={passwordError}
          required
        />
        <PasswordInput
          label="Confirm Password"
          value={form.confirmPassword}
          onChange={(e) => updateField("confirmPassword", e.target.value)}
          required
        />
        <label className="block text-sm">
          <span className="text-slate-700 mb-1 block">Account Type</span>
          <select
            value={form.role}
            onChange={(e) => updateField("role", e.target.value)}
            className="w-full px-4 py-3 rounded-lg border bg-white focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600"
          >
            <option value="patient">Patient</option>
            <option value="doctor">Doctor</option>
          </select>
        </label>
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="rounded border-gray-300" />
          I agree to the Terms of Service and Privacy Policy.
        </div>
        {error && <p className="text-sm text-red-600 -mt-2">{error}</p>}
        <Button 
          type="submit" 
          disabled={registerMutation.isLoading || isSubmittingRef.current}
        >
          {registerMutation.isLoading || isSubmittingRef.current 
            ? "Creating Account..." 
            : "Create Account"}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-600">
        Already have an account?{" "}
        <Link to="/auth/login" className="text-indigo-600 font-medium">
          Log In
        </Link>
      </p>
      <footer className="text-center text-xs text-slate-500 mt-8">
        © 2024 MediCare. All rights reserved.
      </footer>
      </AuthLayout>
    </AuthRoute>
  );
}