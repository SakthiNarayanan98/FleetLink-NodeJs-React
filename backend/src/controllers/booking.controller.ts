// backend/src/controllers/booking.controller.ts

import { Request, Response, NextFunction } from "express";
import * as bookingService from "../services/booking.service";
import { successResponse } from "../utils/responseHandler";

/**
 * Create a new booking
 */
export const createBooking = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const booking: any = await bookingService.createBooking(req.body);
    return successResponse(res, booking, "Booking created successfully");
  } catch (error) {
    return next(error);
  }
};

/**
 * Get all bookings (optional: filter by user or vehicle)
 */
export const getBookings = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId, vehicleId } = req.query;
    const bookings: any = await bookingService.getBookings(
      userId as string,
      vehicleId as string
    );
    return successResponse(res, bookings, "Bookings fetched successfully");
  } catch (error) {
    return next(error);
  }
};
