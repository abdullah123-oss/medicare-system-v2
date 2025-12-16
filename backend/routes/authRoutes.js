import express from "express";
import passport from "../config/passport.js";
import { register } from "../controllers/auth/registerWithOtp.js";
import { verifyOtp } from "../controllers/auth/verifyOtp.js";
import { login, getMe } from "../controllers/authController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { forgotPassword } from "../controllers/auth/forgotPassword.js";
import { resetPassword } from "../controllers/auth/resetPassword.js";

const router = express.Router();

router.post("/register", register);
router.post("/verify-otp", verifyOtp);
router.post("/login", login);
router.get("/me", protect, getMe);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

// Social login with Google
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

