// backend/src/middlewares/errorHandler.ts

import { Request, Response, NextFunction } from "express";

/**
 * Custom error interface to extend default Error
 */
interface CustomError extends Error {
  statusCode?: number;
  details?: any;
}

/**
 * Centralized error handling middleware
 */
export const errorHandler = (
  err: CustomError,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error(`[Error] ${err.message}`);

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
    details: err.details || null,
  });
};
