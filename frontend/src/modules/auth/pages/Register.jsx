// auth/pages/Register.jsx
import React, { useMemo, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import API from "../api/auth.api";
import AuthLayout from "../../../shared/layout/AuthLayout";
import AuthRoute from "../../../shared/guards/AuthRoute";
import Input from "../../../shared/ui/Input";
import PasswordInput from "../../../shared/ui/PasswordInput";
import Button from "../../../shared/ui/Button";
import SocialButton from "../components/SocialButton";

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

  const strongPasswordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key === "password") checkPasswordStrength(value);
  };

  const checkPasswordStrength = (pass) => {
    if (!strongPasswordRegex.test(pass)) {
      setPasswordError(
        "Password must include uppercase, lowercase, number & special character"
      );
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
    onSuccess: () => {
      isSubmittingRef.current = false;
      localStorage.setItem("pendingEmail", form.email);
      navigate("/auth/verify-otp", { replace: true });
    },
    onError: (err) => {
      isSubmittingRef.current = false;
      setError(err?.response?.data?.message || "Registration failed");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmittingRef.current || registerMutation.isLoading) return;

    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (!agree) {
      setError("You must agree to the terms");
      return;
    }

    if (passwordError) {
      setError("Please fix password issues");
      return;
    }

    isSubmittingRef.current = true;
    registerMutation.mutate();
  };

  const headerActions = useMemo(
    () => (
      <Link
        to="/auth/login"
        className="px-4 py-2 rounded-full bg-indigo-600 text-white text-sm font-medium"
      >
        Log In
      </Link>
    ),
    []
  );

  return (
    <AuthRoute>
      <AuthLayout brand="MediCare" actions={headerActions}>
        <h1 className="text-3xl font-bold mb-6">Create Account</h1>

        <SocialButton text="Register with Google" />

        <div className="my-6 text-center text-sm text-slate-500">OR</div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Full Name" value={form.name} onChange={(e) => updateField("name", e.target.value)} required />
          <Input label="Email" type="email" value={form.email} onChange={(e) => updateField("email", e.target.value)} required />
          <Input label="Phone" value={form.phone} onChange={(e) => updateField("phone", e.target.value)} required />

          <PasswordInput label="Password" value={form.password} onChange={(e) => updateField("password", e.target.value)} error={passwordError} required />
          <PasswordInput label="Confirm Password" value={form.confirmPassword} onChange={(e) => updateField("confirmPassword", e.target.value)} required />

          <select
            value={form.role}
            onChange={(e) => updateField("role", e.target.value)}
            className="w-full border rounded-lg px-4 py-3"
          >
            <option value="patient">Patient</option>
            <option value="doctor">Doctor</option>
          </select>

          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
            I agree to terms & privacy policy
          </label>

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <Button type="submit" disabled={registerMutation.isLoading}>
            {registerMutation.isLoading ? "Creating..." : "Create Account"}
          </Button>
        </form>
      </AuthLayout>
    </AuthRoute>
  );
}
