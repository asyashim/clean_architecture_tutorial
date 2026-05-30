import express from "express";
import authRoutes from "./interfaces/routes/authRoutes.js";

const app = express();

app.use(express.json());

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Server Running");
});

export default app;