// backend/src/types/booking.types.ts

/**
 * Booking TypeScript interface
 */
export interface IBooking {
  vehicle: string; // Reference to Vehicle._id
  userId: string; // Name of the person booking
  startTime: Date; // Ride start time
  endTime: Date; // Ride end time
  duration?: number; // Duration in minutes (calculated)
  createdAt?: Date;
  updatedAt?: Date;
  status?: "booked" | "completed" | "cancelled";
}
