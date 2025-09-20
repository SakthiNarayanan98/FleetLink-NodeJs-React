// backend/src/routes/booking.routes.ts

import { Router } from "express";
import { createBooking, getBookings } from "../controllers/booking.controller";

const router = Router();

// POST /api/bookings -> Create a new booking
router.post("/", createBooking);

router.get("/get", getBookings);

export default router;
