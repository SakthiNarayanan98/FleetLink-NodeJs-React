import { Request, Response, NextFunction } from "express";
import * as bookingService from "../../src/services/booking.service";
import { createBooking, getBookings } from "../../src/controllers/booking.controller";

jest.mock("../../src/services/booking.service"); // mock service

describe("Booking Controller", () => {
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

  describe("createBooking", () => {
    it("should create a booking and return success response", async () => {
      const bookingPayload = { vehicleId: "123", customerId: "u1" };
      const savedBooking = { id: "b1", ...bookingPayload };

      (bookingService.createBooking as jest.Mock).mockResolvedValue(savedBooking);

      mockReq.body = bookingPayload;

      await createBooking(
        mockReq as Request,
        mockRes as Response,
        mockNext as NextFunction
      );

      expect(bookingService.createBooking).toHaveBeenCalledWith(bookingPayload);
      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        message: "Booking created successfully",
        data: savedBooking,
      });
    });

    it("should call next with error when service throws", async () => {
      const error = new Error("DB error");
      (bookingService.createBooking as jest.Mock).mockRejectedValue(error);

      mockReq.body = { vehicleId: "123", customerId: "u1" };

      await createBooking(
        mockReq as Request,
        mockRes as Response,
        mockNext as NextFunction
      );

      expect(mockNext).toHaveBeenCalledWith(error);
    });
  });

  describe("getBookings", () => {
    it("should return bookings with success response", async () => {
      const bookingList = [{ id: "b1" }, { id: "b2" }];

      (bookingService.getBookings as jest.Mock).mockResolvedValue(bookingList);

      mockReq.query = { userId: "u1", vehicleId: "v1" };

      await getBookings(
        mockReq as Request,
        mockRes as Response,
        mockNext as NextFunction
      );

      expect(bookingService.getBookings).toHaveBeenCalledWith("u1", "v1");
      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        message: "Bookings fetched successfully",
        data: bookingList,
      });
    });

    it("should call next with error when service fails", async () => {
      const error = new Error("Service failed");
      (bookingService.getBookings as jest.Mock).mockRejectedValue(error);

      mockReq.query = { userId: "u1" };

      await getBookings(
        mockReq as Request,
        mockRes as Response,
        mockNext as NextFunction
      );

      expect(mockNext).toHaveBeenCalledWith(error);
    });
  });
});
