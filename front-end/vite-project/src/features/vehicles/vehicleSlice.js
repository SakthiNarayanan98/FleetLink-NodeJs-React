// src/features/vehicles/vehicleSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Thunk for adding a vehicle
export const addVehicleThunk = createAsyncThunk(
  "vehicles/addVehicle",
  async (vehicleData, { rejectWithValue }) => {
    try {
      const res = await fetch("http://localhost:5000/api/vehicles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(vehicleData),
      });

      if (!res.ok) {
        throw new Error("Failed to add vehicle");
      }

      const data = await res.json();
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// Thunk for fetching vehicles
export const fetchVehiclesThunk = createAsyncThunk(
  "vehicles/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch("http://localhost:5000/api/vehicles/all");
      if (!res.ok) {
        throw new Error("Failed to fetch vehicles");
      }
      const data = await res.json();
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const vehicleSlice = createSlice({
  name: "vehicles",
  initialState: {
    vehicles: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    // Add vehicle
    builder
      .addCase(addVehicleThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(addVehicleThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.vehicles.push(action.payload);
      })
      .addCase(addVehicleThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Fetch vehicles
    builder
      .addCase(fetchVehiclesThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchVehiclesThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.vehicles = action.payload;
      })
      .addCase(fetchVehiclesThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default vehicleSlice.reducer;
