import express from "express";
import authRoutes from "./routes/authRoutes.js";
import listingRoutes from "./routes/listingRoutes.js";

const app = express();
app.use(express.json())
app.use("/api/auth", authRoutes);
app.use("/api/listings", listingRoutes);

export default app;