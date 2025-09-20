// src/api/bookingApi.js
import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api/bookings";

/**-
 * Create a new booking
 * @param {Object} payload - booking payload
 * @returns {Promise<Object>} created booking
 */
export const createBooking = async (payload) => {
  const response = await axios.post(API_BASE_URL, payload);
  return response.data;
};

/**
 * Fetch all bookings
 * @returns {Promise<Array>} array of bookings
 */
export const fetchBookings = async () => {
  const response = await axios.get(`${API_BASE_URL}/get`);
  return response.data;
};

/**
 * Fetch bookings by user/customer ID
 * @param {string} customerId
 * @returns {Promise<Array>} array of bookings
 */
export const fetchBookingsByUser = async (customerId) => {
  const response = await axios.get(`${API_BASE_URL}/user/${customerId}`);
  return response.data;
};

/**
 * Fetch bookings by vehicle ID
 * @param {string} vehicleId
 * @returns {Promise<Array>} array of bookings
 */
export const fetchBookingsByVehicle = async (vehicleId) => {
  const response = await axios.get(`${API_BASE_URL}/vehicle/${vehicleId}`);
  return response.data;
};

/**
 * Cancel a booking
 * @param {string} bookingId
 * @returns {Promise<Object>} message
 */
export const cancelBooking = async (bookingId) => {
  const response = await axios.delete(`${API_BASE_URL}/${bookingId}`);
  return response.data;
};
