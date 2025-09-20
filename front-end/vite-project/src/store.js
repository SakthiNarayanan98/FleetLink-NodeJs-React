// src/store.js
import { configureStore } from "@reduxjs/toolkit";
import vehicleReducer from "./features/vehicles/vehicleSlice";
import bookingReducer from "./features/bookings/bookingSlice";

export const store = configureStore({
  reducer: {
    vehicles: vehicleReducer,
    bookings: bookingReducer,
  },
});
