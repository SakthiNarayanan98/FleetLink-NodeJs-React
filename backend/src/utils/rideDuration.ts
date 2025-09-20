// backend/src/utils/rideDuration.ts

/**
 * Calculate ride duration based on start and end times (in minutes and hours)
 */
export const calculateRideDuration = (
  fromPincode: string,
  toPincode: string
): { durationInMinutes: number; durationInHours: number } => {
  const from = parseInt(fromPincode, 10);
  const to = parseInt(toPincode, 10);

  if (isNaN(from) || isNaN(to)) {
    throw new Error("Invalid pincodes provided");
  }

  const diff = Math.abs(to - from);
  const durationInMinutes = Math.max(15, Math.floor(diff / 10)); 
  const durationInHours = parseFloat((durationInMinutes / 60).toFixed(2));

  return { durationInMinutes, durationInHours };
};

/**
 * Simplified estimated ride duration in hours based on pincodes
 * Placeholder logic: absolute difference modulo 24
 */
export const getEstimatedRideDurationHours = (
  fromPincode: string,
  toPincode: string
): number => {
  const from = parseInt(fromPincode);
  const to = parseInt(toPincode);

  if (isNaN(from) || isNaN(to)) {
    throw new Error("Invalid pincode(s) provided");
  }

  return Math.abs(to - from) % 24; // estimated duration in hours
};
