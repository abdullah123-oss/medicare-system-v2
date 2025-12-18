// controllers/auth/verifyOtp.js
import crypto from "crypto";
import User from "../../models/User.model.js";
import Otp from "../../models/Otp.model.js";
import DoctorProfile from "../../models/DoctorProfile.model.js";
import PatientProfile from "../../models/PatientProfile.model.js";
import { generateToken } from "../../utils/generateToken.js";

export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const hashedOtp = crypto.createHash("sha256").update(otp).digest("hex");

    const record = await Otp.findOne({
      email,
      otp: hashedOtp,
      purpose: "signup",
      expiresAt: { $gt: Date.now() }
    });

    if (!record)
      return res.status(400).json({ message: "Invalid or expired OTP" });

    const user = await User.findOneAndUpdate(
      { email },
      { isEmailVerified: true },
      { new: true }
    );

    // Create role profile if not exists
    if (user.role === "doctor") {
      const exists = await DoctorProfile.findOne({ user: user._id });
      if (!exists)
        await DoctorProfile.create({ user: user._id, consultationFee: 0 });
    }

    if (user.role === "patient") {
      const exists = await PatientProfile.findOne({ user: user._id });
      if (!exists)
        await PatientProfile.create({ user: user._id });
    }

    await Otp.deleteMany({ email, purpose: "signup" });

    res.status(200).json({
      message: "Email verified successfully",
      token: generateToken(user),
      user: {
        id: user._id,
        name: user.name,
        role: user.role
      }
    });
  } catch (err) {
    console.error("Verify OTP Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
