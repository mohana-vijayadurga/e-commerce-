import authRoutes from "./routes/authRoutes.js";
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(express.json());
app.use("/api/auth", authRoutes);

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("MongoDB Error:", err));

app.get("/", (req, res) => {
  res.send("E-Commerce Backend Running");
});

app.listen(process.env.PORT || 5000, () => {
  console.log("🚀 Server Running");
});