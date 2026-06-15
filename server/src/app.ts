import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import enquiryRoutes from "./routes/enquiryRoutes.js";

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/enquiry", enquiryRoutes);
app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "AI & Robotics Workshop API is running ",
    status: "healthy",
  });
});

export default app;