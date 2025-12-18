// controllers/auth/getMe.js
import User from "../../models/User.model.js";

export const getMe = async (req, res) => {
  if (!req.user)
    return res.status(401).json({ message: "Unauthorized" });

  const user = await User.findById(req.user.id).select("-passwordHash");
  res.json(user);
};
