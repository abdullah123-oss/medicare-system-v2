import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({
  email: { type: String, required: true },
  otp: { type: String, required: true },         // hashed OTP for security
  purpose: { type: String, enum:["signup","reset"], required:true },
  expiresAt: { type: Date, required: true }      // OTP expires after X minutes
});

export default mongoose.model("Otp", otpSchema);
