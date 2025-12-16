import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import passport from "./config/passport.js";

dotenv.config();
connectDB();

const app = express();

// Allow the Vite dev server
const allowedOrigins = ["http://localhost:5173", "http://127.0.0.1:5173"];
app.use(
  cors({
    origin: allowedOrigins,
    credentials: false, // set true if you switch to cookie-based auth
  })
);

app.use(express.json());
app.use(passport.initialize());
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
