// src/features/bookings/bookingSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchBookings, createBooking } from "../../api/bookingApi";

// Async thunk to fetch all bookings
export const fetchBookingsThunk = createAsyncThunk(
  "bookings/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const data = await fetchBookings();
      return data;
    } catch (err) {
      return rejectWithValue(err.message || "Failed to fetch bookings");
    }
  }
);

// Async thunk to create a booking
export const createBookingThunk = createAsyncThunk(
  "bookings/create",
  async (bookingData, { rejectWithValue }) => {
    try {
      const newBooking = await createBooking(bookingData);
      return newBooking;
    } catch (err) {
      return rejectWithValue(err.message || "Failed to create booking");
    }
  }
);

const initialState = {
  bookings: [],
  loading: false,
  error: null,
};

const bookingSlice = createSlice({
  name: "bookings",
  initialState,
  reducers: {
    clearBookingError(state) {
      state.error = null;
    },
    clearBookingState(state) {
      state.bookings = [];
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch bookings
    builder.addCase(fetchBookingsThunk.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchBookingsThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.bookings = action.payload;
    });
    builder.addCase(fetchBookingsThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // Create booking
    builder.addCase(createBookingThunk.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(createBookingThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.bookings.push(action.payload);
    });
    builder.addCase(createBookingThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
  },
});

export const { clearBookingError, clearBookingState } = bookingSlice.actions;
export default bookingSlice.reducer;
