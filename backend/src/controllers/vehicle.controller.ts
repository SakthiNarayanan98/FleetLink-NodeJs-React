// backend/src/controllers/vehicle.controller.ts

import { Request, Response, NextFunction } from "express";
import * as vehicleService from "../services/vehicle.service";
import { successResponse } from "../utils/responseHandler";

/**
 * Add a new vehicle
 */
export const addVehicle = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const vehicle: any = await vehicleService.addVehicle(req.body);
    return successResponse(res, vehicle, "Vehicle added successfully");
  } catch (error) {
    return next(error);
  }
};

export const getAllVehicles = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const vehicles = await vehicleService.getAllVehicles();
    return successResponse(res, vehicles, "All vehicles fetched successfully");
  } catch (error) {
    return next(error);
  }
};


/**
 * Get all available vehicles (based on filters if provided)
 */
export const getAvailableVehicles = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { capacityRequired, fromPincode, toPincode, startTime } = req.query;

    if (!capacityRequired || !fromPincode || !toPincode || !startTime) {
      throw new Error("Missing required query parameters");
    }

    // Call service with all 4 required arguments
    const vehicles: any = await vehicleService.getAvailableVehicles(
      Number(capacityRequired),
      fromPincode as string,
      toPincode as string,
      new Date(startTime as string)
    );

    return successResponse(res, vehicles, "Available vehicles fetched successfully");
  } catch (error) {
    return next(error);
  }
};
