// backend/src/services/vehicle.service.ts

import Vehicle from "../models/vehicle.model";
import Booking from "../models/booking.model";
import { IVehicle } from "../types/vehicle.types";
import { getEstimatedRideDurationHours } from "../utils/rideDuration";

/**
 * Add a new vehicle to the fleet
 */
export const addVehicle = async (vehicleData: IVehicle) => {
  const vehicle = new Vehicle(vehicleData);
  return await vehicle.save();
};

//Get All Vechicle
export const getAllVehicles = async () => {
  try {
    const vehicles = await Vehicle.find(); // or Vehicle.findAll() if using Sequelize
    return vehicles;
  } catch (error) {
    throw new Error("Failed to fetch vehicles");
  }
};

/**
 * Calculate ride duration in hours
 */
const calculateRideDuration = (fromPincode: string, toPincode: string): number => {
  return Math.abs(parseInt(toPincode) - parseInt(fromPincode)) % 24;
};

export const getAvailableVehicles = async (
  capacityRequired: number,
  fromPincode: string,
  toPincode: string,
  startTime: Date
) => {
  // Step 1: Calculate estimated duration
  const estimatedRideDurationHours = calculateRideDuration(fromPincode, toPincode);

  const endTime = new Date(startTime);
  endTime.setHours(endTime.getHours() + estimatedRideDurationHours);

  console.log("Searching available vehicles between:", startTime, "to", endTime);

  // Step 2: Get vehicles with enough capacity
  const vehicles = await Vehicle.find({
    capacity: { $gte: capacityRequired },
  });

  // Step 3: Filter vehicles that are not booked during this time
  const availableVehicles: any[] = [];

  for (const vehicle of vehicles) {
    const conflict = await Booking.findOne({
      vehicle: vehicle._id,
      $or: [
        {
          startTime: { $lt: endTime },
          endTime: { $gt: startTime },
        },
      ],
    });

    if (!conflict) {
      availableVehicles.push(vehicle);
    }
  }

  return {
    estimatedRideDurationHours,
    vehicles: availableVehicles,
  };
};

