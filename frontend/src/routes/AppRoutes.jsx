import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import VerifyOtp from "../pages/auth/VerifyOtp";
import ForgotPassword from "../pages/auth/ForgotPassword";
import ResetPassword from "../pages/auth/ResetPassword";
import SocialLoginSuccess from "../pages/auth/SocialLoginSuccess";
import PatientDashboard from "../pages/dashboard/PatientDashboard";
import DoctorDashboard from "../pages/dashboard/DoctorDashboard";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import AuthRoute from "../components/auth/AuthRoute";

export default function AppRoutes(){
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/auth/login" replace />} />

      <Route path="/auth/login" element={<AuthRoute><Login/></AuthRoute>} />
      <Route path="/auth/register" element={<AuthRoute><Register/></AuthRoute>} />
      <Route path="/auth/verify-otp" element={<AuthRoute><VerifyOtp/></AuthRoute>} />
      <Route path="/auth/forgot-password" element={<AuthRoute><ForgotPassword/></AuthRoute>} />
      <Route path="/auth/reset-password" element={<AuthRoute><ResetPassword/></AuthRoute>} />
      <Route path="/auth/social-success" element={<SocialLoginSuccess/>} />
      <Route path="/social-login-success" element={<SocialLoginSuccess/>} />

      <Route 
        path="/dashboard/patient" 
        element={
          <ProtectedRoute allowedRoles={["patient"]}>
            <PatientDashboard/>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/dashboard/doctor" 
        element={
          <ProtectedRoute allowedRoles={["doctor"]}>
            <DoctorDashboard/>
          </ProtectedRoute>
        } 
      />
      <Route path="*" element={<div className="p-8">Not Found</div>} />
    </Routes>
  );
}
