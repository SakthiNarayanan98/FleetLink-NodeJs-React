import { Response } from "express";

export const successResponse = (
  res: Response,
  data: any,
  message = "Success"
) => {
  return res.status(200).json({
    success: true,
    message,
    data,
  });
};

/**
 * Error Response Handler
 */
export const errorResponse = (
  res: Response,
  message: string,
  statusCode = 500,
  details: any = null
): Response => {
  return res.status(statusCode).json({
    success: false,
    message,
    details,
  });
};
