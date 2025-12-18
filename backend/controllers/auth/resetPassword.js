// controllers/auth/resetPassword.js
import User from "../../models/User.model.js";
import Otp from "../../models/Otp.model.js";
import bcrypt from "bcryptjs";
import crypto from "crypto";

export const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    const hashedOtp = crypto.createHash("sha256").update(otp).digest("hex");

    const record = await Otp.findOne({
      email,
      otp: hashedOtp,
      purpose: "reset",
      expiresAt: { $gt: Date.now() }
    });

    if (!record)
      return res.status(400).json({ message: "Invalid or expired OTP" });

    const passwordHash = await bcrypt.hash(newPassword, 10);

    await User.updateOne({ email }, { passwordHash });

    await Otp.deleteMany({ email, purpose: "reset" });

    res.json({ message: "Password reset successful" });
  } catch (err) {
    console.error("Reset Password Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
