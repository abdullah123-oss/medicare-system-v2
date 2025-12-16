import crypto from "crypto";
import User from "../../models/User.model.js";
import Otp from "../../models/Otp.model.js";
import { generateToken } from "../../utils/generateToken.js";

export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const hashedOtp = crypto.createHash("sha256").update(otp).digest("hex");

    const record = await Otp.findOne({ email, otp: hashedOtp, purpose: "signup" });
    if (!record) return res.status(400).json({ message: "Invalid OTP" });

    if (record.expiresAt < Date.now())
      return res.status(400).json({ message: "OTP expired" });

    // Mark user verified
    await User.updateOne({ email }, { isEmailVerified: true });

    // Remove used OTP
    await Otp.deleteMany({ email });

    const user = await User.findOne({ email });

    return res.status(200).json({
      message: "Email verified successfully",
      token: generateToken(user),
      user: { id: user._id, email: user.email, role: user.role }
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};
