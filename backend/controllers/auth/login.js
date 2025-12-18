// controllers/auth/login.js
import bcrypt from "bcryptjs";
import User from "../../models/User.model.js";
import { generateToken } from "../../utils/generateToken.js";

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(404).json({ message: "User not found" });

    if (!user.isEmailVerified)
      return res.status(403).json({ message: "Email not verified" });

    if (!user.passwordHash) {
      return res.status(400).json({
        message: "This account uses Google Login."
      });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    res.json({
      message: "Login successful",
      token: generateToken(user),
      user: {
        id: user._id,
        name: user.name,
        role: user.role
      }
    });
  } catch (err) {
    console.error("Login Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
