// backend/src/app.ts

import express, { Application } from "express";
import cors from "cors";
import morgan from "morgan";
import vehicleRoutes from "./routes/vehicle.routes";
import bookingRoutes from "./routes/booking.routes";
import {errorHandler} from "./middlewares/errorHandler";

const app: Application = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/bookings", bookingRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "OK", message: "API is running 🚀" });
});

// Error handling middleware (must be last)
app.use(errorHandler);

export default app;
