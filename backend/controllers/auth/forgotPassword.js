// controllers/auth/forgotPassword.js
import User from "../../models/User.model.js";
import Otp from "../../models/Otp.model.js";
import crypto from "crypto";
import { sendEmail } from "../../utils/sendEmail.js";

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(404).json({ message: "User not found" });

    await Otp.deleteMany({ email, purpose: "reset" });

    const otp = String(Math.floor(100000 + Math.random() * 900000));
    const hashedOtp = crypto.createHash("sha256").update(otp).digest("hex");

    await Otp.create({
      email,
      otp: hashedOtp,
      purpose: "reset",
      expiresAt: Date.now() + 5 * 60 * 1000
    });

    await sendEmail(
      email,
      "Reset Password OTP",
      `<h2>Your OTP is ${otp}</h2><p>Valid for 5 minutes.</p>`
    );

    res.json({ message: "Reset OTP sent to email" });
  } catch (err) {
    console.error("Forgot Password Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
