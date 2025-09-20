// models/vehicle.model.ts
import mongoose, { Schema, Document } from "mongoose";
import { IVehicle } from "../types/vehicle.types";

export interface VehicleDocument extends IVehicle, Document {}

const vehicleSchema: Schema = new Schema(
  {
    make: { type: String, required: true },
    model: { type: String, required: true },
    year: { type: Number, required: true },
    registrationNumber: { type: String, required: true, unique: true },
    capacity: { type: Number, required: true },
    available: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Vehicle = mongoose.model<VehicleDocument>("Vehicle", vehicleSchema);
export default Vehicle;
