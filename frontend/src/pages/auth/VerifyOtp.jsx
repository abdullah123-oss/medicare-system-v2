// pages/auth/VerifyOtp.jsx (Updated to match the desired screenshots exactly)
import React, { useEffect, useMemo, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { useAuthStore } from "../../stores/authStore";
import API from "../../services/api";
import AuthLayout from "../../components/auth/AuthLayout";
import OtpInput from "../../components/auth/OtpInput";
import Button from "../../components/ui/Button";

export default function VerifyOtp() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || location.state?.phone; // Support both if needed
  const setToken = useAuthStore((s) => s.setToken);
  const setUser = useAuthStore((s) => s.setUser);
  const isSubmittingRef = useRef(false);
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [timer, setTimer] = useState(119); // Starts at 01:59
  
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
      if (!data?.token) {
        setError(data?.message || "Verification failed");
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
      setError(err?.response?.data?.message || "Invalid or expired code");
    },
  });
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmittingRef.current || verifyMutation.isLoading) return;
    if (otp.length !== 6) {
      setError("Please enter a complete 6-digit code");
      return;
    }
    setError("");
    isSubmittingRef.current = true;
    verifyMutation.mutate();
  };

  const formattedTimer = useMemo(() => {
    const mins = Math.floor(timer / 60).toString().padStart(2, "0");
    const secs = (timer % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  }, [timer]);

  const maskedIdentifier = useMemo(() => {
    if (!email) return "";
    if (email.includes("@")) {
      // Email masking: ba***r@gmail.com
      const [user, domain] = email.split("@");
      const maskedUser = user.length >= 4 ? `${user.slice(0, 2)}***${user.slice(-1)}` : `${user.slice(0, 1)}***${user.slice(-1)}`;
      return `${maskedUser}@${domain}`;
    } else {
      // Phone masking: +1 (555) *** -8899
      return `+1 (${email.slice(0,3)}) *** -${email.slice(-4)}`;
    }
  }, [email]);

  const headerActions = (
    <button className="text-sm text-slate-600 hover:text-slate-900 font-medium transition-colors">
      Need Help?
    </button>
  );

  return (
    <AuthLayout brand="MediPortal" actions={headerActions} isVerify={true}>
      <div className="text-center mb-8">
        {/* Shield with Lock Icon */}
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 text-white flex items-center justify-center mx-auto mb-6 shadow-lg">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-8 h-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-3">Verify Your Identity</h1>
        <p className="text-sm text-slate-600">
          Enter the 6-digit code sent to
        </p>
        <p className="text-base font-semibold text-indigo-600 mt-1">
          {maskedIdentifier}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <OtpInput value={otp} onChange={setOtp} />

        {/* Timer with clock icon */}
        <div className="flex items-center justify-center gap-2 text-sm text-slate-600">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Code expires in <span className="font-bold text-indigo-600">{formattedTimer}</span></span>
        </div>

        {error && <p className="text-sm text-red-600 text-center font-medium -mt-2">{error}</p>}

        <Button
          type="submit"
          disabled={verifyMutation.isLoading || otp.length < 6 || isSubmittingRef.current}
          className="bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 shadow-lg hover:shadow-xl text-base font-semibold py-3.5"
        >
          {verifyMutation.isLoading || isSubmittingRef.current ? "Verifying..." : "VERIFY ACCOUNT"}
        </Button>

        <p className="text-center text-sm text-slate-600">
          Didn't receive the code?{" "}
          <button
            type="button"
            className="text-indigo-600 font-semibold hover:underline"
            onClick={() => setTimer(119)}
          >
            Resend
          </button>
        </p>
      </form>
    </AuthLayout>
  );
}