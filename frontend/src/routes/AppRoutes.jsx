import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../modules/auth/pages/Login";
import Register from "../modules/auth/pages/Register";
import VerifyOtp from "../modules/auth/pages/VerifyOtp";
import ForgotPassword from "../modules/auth/pages/ForgotPassword";
import ResetPassword from "../modules/auth/pages/ResetPassword";
import SocialLoginSuccess from "../modules/auth/pages/SocialLoginSuccess";
import PatientDashboard from "../modules/dashboard/pages/PatientDashboard";
import DoctorDashboard from "../modules/dashboard/pages/DoctorDashboard";
import ProtectedRoute from "../shared/guards/ProtectedRoute";
import AuthRoute from "../shared/guards/AuthRoute";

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
