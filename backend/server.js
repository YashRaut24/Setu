import connectDB from "./src/config/db.js";

import listingRoutes from "./src/routes/listingRoutes.js";
import app from "./src/app.js";

import dotenv from "dotenv";
dotenv.config();

connectDB();

app.use("/api/listings",listingRoutes);

app.get("/health", (req, res) => {
  res.json({ message: "Server is running" });
});

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found"
  });
});

app.use((err, req, res, next) => {
  if (err.name === "CastError") {
    return res.status(400).json({
      message: "Invalid ID format"
    });
  }

  console.error(err);

  res.status(500).json({
    message: "Something went wrong"
  });
});

app.listen(5000,()=>console.log("Sever running successfully"))