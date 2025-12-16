import mongoose from "mongoose";

const doctorProfileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true, required: true},

    specialization: { type: String, required: true },
    qualifications: [String],
    yearsOfExperience: Number,

    clinicName: String,
    clinicAddress: String,
    consultationFee: { type: Number, required: true },

    bio: String,
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const DoctorProfile = mongoose.model("DoctorProfile", doctorProfileSchema);
export default DoctorProfile;
