import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, unique: true, required: true, lowercase: true },
    phone: { type: String, required: true },
    
    // OPTIONAL because social login users do not have a password
    passwordHash: { 
      type: String, 
      required: false,
      default: "" 
    },
    
    // Role determines associated profile type
    role: { 
      type: String, 
      enum: ["patient", "doctor", "admin"], 
      default: "patient" 
    },

    profileImageUrl: String,
    isEmailVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;
