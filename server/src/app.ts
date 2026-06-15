import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import enquiryRoutes from "./routes/enquiryRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health Check
app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    status: "UP",
    service: "AI & Robotics Workshop API",
    environment: process.env.NODE_ENV || "development",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// API Routes
app.use("/api/enquiry", enquiryRoutes);

// Root Route
app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "AI & Robotics Workshop API is running",
  });
});

export default app;