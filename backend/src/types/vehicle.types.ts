// types/vehicle.types.ts
export interface IVehicle {
  make: string;
  vehicleModel: string; // renamed from "model"
  year: number;
  registrationNumber: string;
  capacity: number;
  available?: boolean;
}
