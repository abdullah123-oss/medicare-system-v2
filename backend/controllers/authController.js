import bcrypt from "bcryptjs";
import User from "../models/User.model.js";
import DoctorProfile from "../models/DoctorProfile.model.js";
import PatientProfile from "../models/PatientProfile.model.js";
import { generateToken } from "../utils/generateToken.js";

// ---------------- REGISTER ----------------
export const register = async (req, res) => {
  try {
    const { name, email, phone, password, role } = req.body;

    // Check duplicate email
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email already registered" });

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
      name, email, phone, passwordHash, role
    });

    // Create profile based on role
    if (role === "doctor") {
      await DoctorProfile.create({ user: user._id, consultationFee: 0 });
    }
    if (role === "patient") {
      await PatientProfile.create({ user: user._id });
    }

    return res.status(201).json({
      message: "Registration successful",
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });

  } catch (error) {
    console.log("Register error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// ---------------- LOGIN ----------------
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }); 
    if (!user) 
      return res.status(404).json({ message: "User not found" });

    if (!user.isEmailVerified)
      return res.status(403).json({ message: "Email not verified" });

    // PREVENT LOGIN IF USER REGISTERED WITH GOOGLE
    if (!user.passwordHash || user.passwordHash === "") {
      return res.status(400).json({
        message: "This account uses Google Login. Please sign in using Google."
      });
    }

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) 
      return res.status(400).json({ message: "Invalid credentials" });

    const token = generateToken(user);

    return res.status(200).json({
      message: "Login successful",
      token,
      user: { id: user._id, name: user.name, role: user.role }
    });

  } catch (error) {
    console.log("Login error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// ---------------- GET LOGGED USER ----------------
export const getMe = async (req, res) => {
  const user = await User.findById(req.user.id).select("-passwordHash");
  return res.status(200).json(user);
};
