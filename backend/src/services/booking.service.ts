// backend/src/services/booking.service.ts

import Booking from "../models/booking.model";
import Vehicle from "../models/vehicle.model";
import { getEstimatedRideDurationHours } from "../utils/rideDuration";


export const createBooking = async (bookingData: {
  vehicleId: string;
  fromPincode: string;
  toPincode: string;
  startTime: string | Date;
  customerId: string;
}) => {
  const { vehicleId, fromPincode, toPincode, startTime, customerId } = bookingData;

  // 1. Validate vehicle exists
  const vehicle = await Vehicle.findById(vehicleId);
  if (!vehicle) throw new Error("Vehicle not found");

  // 2. Calculate booking end time
  const estimatedRideDurationHours = getEstimatedRideDurationHours(
    fromPincode,
    toPincode
  );
  const start = new Date(startTime);
  const end = new Date(start);
  end.setHours(end.getHours() + estimatedRideDurationHours);

  // 3. Re-verify no overlapping bookings
  const overlappingBooking = await Booking.findOne({
    vehicle: vehicle._id,
    $or: [{ startTime: { $lt: end }, endTime: { $gt: start } }],
  });

  if (overlappingBooking) {
    const error: any = new Error("Vehicle is already booked for this time slot");
    error.statusCode = 409;
    throw error;
  }

  // 4. Create booking
  const booking = new Booking({
    vehicleId: vehicle._id,
    customerId: customerId,
    fromPincode,
    toPincode,
    startTime: start,
    endTime: end,
    duration: estimatedRideDurationHours,
  });

  return await booking.save();
};


/**
 * Get bookings (optional: filter by customer or vehicle)
 */
export const getBookings = async (customerId?: string, vehicleId?: string) => {
  const filter: any = {};
  if (customerId) filter.customerId = customerId;
  if (vehicleId) filter.vehicleId = vehicleId;

  return await Booking.find(filter).populate("vehicleId");
};
