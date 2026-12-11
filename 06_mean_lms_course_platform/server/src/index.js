import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import courseRoutes from "./routes/courseRoutes.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/courses", courseRoutes);

const PORT = process.env.PORT || 5012;
mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/learnsphere_db")
  .then(() => app.listen(PORT, () => console.log(`LearnSphere API on ${PORT}`)));
