
import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import resumeRoutes from "./routes/resumeRoutes.js";

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/resumes", resumeRoutes);

// Home API
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "AI Resume Analyzer API Running"
  });
});

// Error handler for upload errors
app.use((err, req, res, next) => {
  console.error(err);

  res.status(err.code === "LIMIT_FILE_SIZE" ? 400 : 400).json({
    success: false,
    message: err.message || "Request failed"
  });
});

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Database connection failed:", error);
  });
