// auth/pages/VerifyOtp.jsx
import React, { useEffect, useMemo, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { useAuthStore } from "../store/auth.store";
import API from "../api/auth.api";
import AuthLayout from "../../../shared/layout/AuthLayout";
import Button from "../../../shared/ui/Button";
import OtpInput from "../components/OtpInput";

export default function VerifyOtp() {
  const navigate = useNavigate();
  const location = useLocation();
  const email =
    location.state?.email || localStorage.getItem("pendingEmail");

  const { setAuth } = useAuthStore();
  const isSubmittingRef = useRef(false);

  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [timer, setTimer] = useState(120);

  useEffect(() => {
    if (!email) navigate("/auth/register", { replace: true });
  }, [email, navigate]);

  useEffect(() => {
    if (timer <= 0) return;
    const id = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [timer]);

  const verifyMutation = useMutation({
    mutationFn: async () => {
      const res = await API.post("/auth/verify-otp", { email, otp });
      return res.data;
    },
    onSuccess: (data) => {
      isSubmittingRef.current = false;
      localStorage.removeItem("pendingEmail");
      setAuth(data.token, data.user);

      const role = data.user.role;
      navigate(
        role === "doctor" ? "/dashboard/doctor" : "/dashboard/patient",
        { replace: true }
      );
    },
    onError: (err) => {
      isSubmittingRef.current = false;
      setError(err?.response?.data?.message || "Invalid or expired OTP");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (otp.length !== 6) return setError("Enter complete 6-digit OTP");
    if (isSubmittingRef.current) return;
    setError("");
    isSubmittingRef.current = true;
    verifyMutation.mutate();
  };

  const formattedTimer = useMemo(
    () =>
      `${String(Math.floor(timer / 60)).padStart(2, "0")}:${String(
        timer % 60
      ).padStart(2, "0")}`,
    [timer]
  );

  return (
    <AuthLayout brand="MediCare" isVerify>
      <h1 className="text-2xl font-bold text-center mb-4">Verify OTP</h1>
      <p className="text-center text-sm mb-6">
        Code sent to <strong>{email}</strong>
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <OtpInput value={otp} onChange={setOtp} />

        <p className="text-center text-sm">
          Expires in <span className="font-semibold">{formattedTimer}</span>
        </p>

        {error && <p className="text-red-600 text-center">{error}</p>}

        <Button type="submit" disabled={verifyMutation.isLoading}>
          {verifyMutation.isLoading ? "Verifying..." : "Verify Account"}
        </Button>
      </form>
    </AuthLayout>
  );
}
