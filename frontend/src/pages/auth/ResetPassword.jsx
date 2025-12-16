import React, { useEffect, useMemo, useState, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import AuthLayout from "../../components/auth/AuthLayout";
import AuthRoute from "../../components/auth/AuthRoute";
import Input from "../../components/ui/Input";
import PasswordInput from "../../components/ui/PasswordInput";
import Button from "../../components/ui/Button";
import OtpInput from "../../components/auth/OtpInput";
import API from "../../services/api";

export default function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;
  const isSubmittingRef = useRef(false);

  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!email) navigate("/auth/forgot-password", { replace: true });
  }, [email, navigate]);

  const mutation = useMutation({
    mutationFn: async () => {
      const res = await API.post("/auth/reset-password", {
        email,
        otp,
        newPassword: password,
      });
      return res.data;
    },
    onSuccess: (data) => {
      isSubmittingRef.current = false;
      setMessage(data?.message || "Password reset successful");
      setError("");
      setTimeout(() => navigate("/auth/login", { replace: true }), 1000);
    },
    onError: (err) => {
      isSubmittingRef.current = false;
      setMessage("");
      setError(err?.response?.data?.message || "Reset failed");
    },
  });

  const actions = useMemo(
    () => (
      <Link to="/auth/login" className="text-sm font-semibold text-slate-600 hover:text-slate-900">
        Back to Login
      </Link>
    ),
    []
  );

  return (
    <AuthRoute>
      <AuthLayout brand="HealthPortal" actions={actions}>
      <div className="text-center mb-8">
        <div className="w-12 h-12 rounded-full bg-[#EEF2FF] text-[#3B5CCC] flex items-center justify-center mx-auto mb-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75A4.5 4.5 0 007.5 6.75V10.5m-3 3h15" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 10.5h10.5v6.75A2.25 2.25 0 0115 19.5H9a2.25 2.25 0 01-2.25-2.25V10.5z" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-slate-900">Secure Your Account</h1>
        <p className="text-sm text-slate-600 mt-2">
          Create a new, strong password to regain access. Resetting for <span className="font-semibold">{email}</span>
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (isSubmittingRef.current || mutation.isLoading) return;
          setError("");
          setMessage("");
          if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
          }
          if (otp.length !== 6) {
            setError("Please enter a complete 6-digit code");
            return;
          }
          isSubmittingRef.current = true;
          mutation.mutate();
        }}
        className="space-y-6"
      >
        <div className="space-y-4">
          <label className="text-sm font-medium text-slate-700 block text-left">
            Enter 6-digit code
            <div className="mt-3">
              <OtpInput value={otp} onChange={setOtp} />
            </div>
          </label>

          <PasswordInput
            label="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <PasswordInput
            label="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <div className="text-xs text-slate-500 space-y-1">
            <div className="flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-[#3B5CCC]" />
              Must contain 8+ characters
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-slate-300" />
              Must contain one uppercase letter & one symbol
            </div>
          </div>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}
        {message && <p className="text-sm text-emerald-600">{message}</p>}

        <Button
          type="submit"
          disabled={mutation.isLoading || otp.length < 6 || isSubmittingRef.current}
          className="w-full"
        >
          {mutation.isLoading || isSubmittingRef.current 
            ? "Resetting..." 
            : "Reset Password"}
        </Button>
      </form>

      <p className="mt-8 text-sm text-slate-600">
        If you are having trouble, please contact{" "}
        <Link to="/support" className="text-[#3B5CCC] font-semibold">
          support
        </Link>
        .
      </p>
      </AuthLayout>
    </AuthRoute>
  );
}
