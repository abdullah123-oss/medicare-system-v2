import jwt from "jsonwebtoken";

export const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role },     // payload
    process.env.JWT_SECRET,                // secret key
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
  );
};
