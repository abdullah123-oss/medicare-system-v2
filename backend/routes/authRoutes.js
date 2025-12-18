// routes/authRoutes.js
import express from "express";
import passport from "../config/passport.js";

import { registerWithOtp } from "../controllers/auth/registerWithOtp.js";
import { verifyOtp } from "../controllers/auth/verifyOtp.js";
import { login } from "../controllers/auth/login.js";
import { getMe } from "../controllers/auth/getMe.js";
import { forgotPassword } from "../controllers/auth/forgotPassword.js";
import { resetPassword } from "../controllers/auth/resetPassword.js";

import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// ---------- AUTH ----------
router.post("/register", registerWithOtp);
router.post("/verify-otp", verifyOtp);
router.post("/login", login);
router.get("/me", protect, getMe);

// ---------- PASSWORD ----------
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

// ---------- GOOGLE AUTH ----------
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  (req, res) => {
    const { token } = req.user;

    const redirectUrl =
      `http://localhost:5173/social-login-success?token=${token}`;

    return res.redirect(redirectUrl);
  }
);

export default router;
