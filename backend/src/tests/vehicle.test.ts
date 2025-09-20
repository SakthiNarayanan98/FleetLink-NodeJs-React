import { Request, Response, NextFunction } from "express";
import * as vehicleService from "../../src/services/vehicle.service";
import { addVehicle, getAvailableVehicles } from "../../src/controllers/vehicle.controller";

jest.mock("../../src/services/vehicle.service");

describe("Vehicle Controller", () => {
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  let mockNext: NextFunction;

  beforeEach(() => {
    mockReq = {};
    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    mockNext = jest.fn();
    jest.clearAllMocks();
  });

  describe("addVehicle", () => {
    it("should add a vehicle and return success response", async () => {
      const vehiclePayload = { name: "Truck", capacityKg: 2000, tyres: 6 };
      const createdVehicle = { id: "v1", ...vehiclePayload };

      (vehicleService.addVehicle as jest.Mock).mockResolvedValue(createdVehicle);

      mockReq.body = vehiclePayload;

      await addVehicle(
        mockReq as Request,
        mockRes as Response,
        mockNext as NextFunction
      );

      expect(vehicleService.addVehicle).toHaveBeenCalledWith(vehiclePayload);
      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        message: "Vehicle added successfully",
        data: createdVehicle,
      });
    });

    it("should call next with error when service fails", async () => {
      const error = new Error("Service failed");
      (vehicleService.addVehicle as jest.Mock).mockRejectedValue(error);

      mockReq.body = { name: "Car" };

      await addVehicle(
        mockReq as Request,
        mockRes as Response,
        mockNext as NextFunction
      );

      expect(mockNext).toHaveBeenCalledWith(error);
    });
  });

  describe("getAvailableVehicles", () => {
    it("should return available vehicles with success response", async () => {
      const query = {
        capacityRequired: "1000",
        fromPincode: "600001",
        toPincode: "600050",
        startTime: "2025-09-19T10:00:00Z",
      };

      const serviceResponse = {
        estimatedRideDurationHours: 1,
        vehicles: [{ id: "v1", name: "Truck" }],
      };

      (vehicleService.getAvailableVehicles as jest.Mock).mockResolvedValue(
        serviceResponse
      );

      mockReq.query = query;

      await getAvailableVehicles(
        mockReq as Request,
        mockRes as Response,
        mockNext as NextFunction
      );

      expect(vehicleService.getAvailableVehicles).toHaveBeenCalledWith(
        1000,
        "600001",
        "600050",
        new Date("2025-09-19T10:00:00Z")
      );
      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        message: "Available vehicles fetched successfully",
        data: serviceResponse,
      });
    });

    it("should throw error if query params are missing", async () => {
      mockReq.query = { capacityRequired: "1000" }; // incomplete

      await getAvailableVehicles(
        mockReq as Request,
        mockRes as Response,
        mockNext as NextFunction
      );

      expect(mockNext).toHaveBeenCalled();
      const error = (mockNext as jest.Mock).mock.calls[0][0];
      expect(error).toBeInstanceOf(Error);
      expect(error.message).toBe("Missing required query parameters");
    });

    it("should call next with error when service fails", async () => {
      const error = new Error("Service failed");
      (vehicleService.getAvailableVehicles as jest.Mock).mockRejectedValue(error);

      mockReq.query = {
        capacityRequired: "1000",
        fromPincode: "600001",
        toPincode: "600050",
        startTime: "2025-09-19T10:00:00Z",
      };

      await getAvailableVehicles(
        mockReq as Request,
        mockRes as Response,
        mockNext as NextFunction
      );

      expect(mockNext).toHaveBeenCalledWith(error);
    });
  });
});
