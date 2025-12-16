import User from "../../models/User.model.js";
import Otp from "../../models/Otp.model.js";
import bcrypt from "bcryptjs";
import crypto from "crypto";

export const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    const hashedOtp = crypto.createHash("sha256").update(otp).digest("hex");

    const record = await Otp.findOne({ email, otp: hashedOtp, purpose:"reset" });
    if (!record) return res.status(400).json({ message: "Invalid OTP" });
    if (record.expiresAt < Date.now())
      return res.status(400).json({ message: "OTP Expired" });

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await User.updateOne({ email }, { passwordHash: hashedPassword });

    await Otp.deleteMany({ email, purpose:"reset" }); // remove used OTPs

    return res.json({ message: "Password reset successful. You can now login." });

  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server error" });
  }
};
