// backend/src/models/booking.model.ts

import mongoose, { Schema, Document } from "mongoose";
import { IBooking } from "../types/booking.types";
import { calculateRideDuration } from "../utils/rideDuration";

export interface BookingDocument extends IBooking, Document {
  fromPincode: string;
  toPincode: string;
}

const bookingSchema: Schema = new Schema(
  {
    vehicleId: { type: Schema.Types.ObjectId, ref: "Vehicle", required: true }, // renamed
    customerId: { type: String, required: true }, // renamed
    fromPincode: { type: String, required: true },
    toPincode: { type: String, required: true },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    duration: { type: Number }, // computed in minutes
    status: {
      type: String,
      enum: ["booked", "completed", "cancelled"],
      default: "booked",
    },
  },
  { timestamps: true }
);

// Middleware: calculate ride duration before saving
bookingSchema.pre<BookingDocument>("save", function (next) {
  if (this.fromPincode && this.toPincode) {
    const { durationInMinutes } = calculateRideDuration(
      this.fromPincode,
      this.toPincode
    );
    this.duration = durationInMinutes;
  }
  next();
});

const Booking = mongoose.model<BookingDocument>("Booking", bookingSchema);
export default Booking;
