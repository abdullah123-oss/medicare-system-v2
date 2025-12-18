// controllers/auth/registerWithOtp.js
import bcrypt from "bcryptjs";
import User from "../../models/User.model.js";
import Otp from "../../models/Otp.model.js";
import { sendEmail } from "../../utils/sendEmail.js";
import crypto from "crypto";

export const registerWithOtp = async (req, res) => {
  try {
    const { name, email, phone, password, role } = req.body;

    // Password strength
    const strongPasswordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (!strongPasswordRegex.test(password)) {
      return res.status(400).json({
        message:
          "Password must be 8+ chars, include uppercase, lowercase, number & special character"
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    // Create or update unverified user
    const user = await User.findOneAndUpdate(
      { email },
      {
        name,
        email,
        phone,
        passwordHash,
        role,
        isEmailVerified: false
      },
      { upsert: true, new: true }
    );

    // Remove previous signup OTPs
    await Otp.deleteMany({ email, purpose: "signup" });

    // Generate OTP
    const otp = String(Math.floor(100000 + Math.random() * 900000));
    const hashedOtp = crypto.createHash("sha256").update(otp).digest("hex");

    await Otp.create({
      email,
      otp: hashedOtp,
      purpose: "signup",
      expiresAt: Date.now() + 5 * 60 * 1000
    });

    await sendEmail(
      email,
      "Verify Your Account",
      `<h2>Your OTP is ${otp}</h2><p>Valid for 5 minutes.</p>`
    );

    res.json({ message: "OTP sent to email. Please verify." });
  } catch (err) {
    console.error("Register OTP Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
