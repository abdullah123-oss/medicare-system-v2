// auth/pages/ResetPassword.jsx
import React, { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import API from "../api/auth.api";
import AuthLayout from "../../../shared/layout/AuthLayout";
import AuthRoute from "../../../shared/guards/AuthRoute";
import PasswordInput from "../../../shared/ui/PasswordInput";
import Button from "../../../shared/ui/Button";
import OtpInput from "../components/OtpInput";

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
      setMessage(data.message);
      setTimeout(() => navigate("/auth/login", { replace: true }), 1000);
    },
    onError: (err) => {
      isSubmittingRef.current = false;
      setError(err?.response?.data?.message || "Reset failed");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword)
      return setError("Passwords do not match");
    if (otp.length !== 6)
      return setError("Enter complete 6-digit OTP");

    setError("");
    isSubmittingRef.current = true;
    mutation.mutate();
  };

  return (
    <AuthRoute>
      <AuthLayout brand="MediCare">
        <h1 className="text-2xl font-bold mb-6">Reset Password</h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <OtpInput value={otp} onChange={setOtp} />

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

          {error && <p className="text-red-600">{error}</p>}
          {message && <p className="text-green-600">{message}</p>}

          <Button type="submit" disabled={mutation.isLoading}>
            {mutation.isLoading ? "Resetting..." : "Reset Password"}
          </Button>
        </form>
      </AuthLayout>
    </AuthRoute>
  );
}
