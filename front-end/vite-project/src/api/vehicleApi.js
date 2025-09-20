// src/api/vehicleApi.js
import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api/vehicles";

/**
 * Fetch all vehicles
 * @returns {Promise<Array>} array of vehicles
 */
export const fetchVehicles = async () => {
  const response = await axios.get(API_BASE_URL);
  return response.data;
};

/**
 * Fetch available vehicles (with filters)
 * @param {number} capacityRequired
 * @param {string} fromPincode
 * @param {string} toPincode
 * @param {string} startTime
 * @returns {Promise<Array>} array of vehicles
 */
export const fetchAvailableVehicles = async (capacityRequired, fromPincode, toPincode, startTime) => {
  const response = await axios.get(`${API_BASE_URL}/available`, {
    params: { capacityRequired, fromPincode, toPincode, startTime },
  });
  return response.data;
};

/**
 * Fetch single vehicle by ID
 * @param {string} vehicleId
 * @returns {Promise<Object>} vehicle object
 */
export const fetchVehicleById = async (vehicleId) => {
  const response = await axios.get(`${API_BASE_URL}/${vehicleId}`);
  return response.data;
};

/**
 * Add a new vehicle
 * @param {Object} payload - vehicle data
 * @returns {Promise<Object>} newly added vehicle
 */
export const addVehicle = async (payload) => {
  const response = await axios.post(API_BASE_URL, payload);
  return response.data;
};

/**
 * Delete a vehicle
 * @param {string} vehicleId
 * @returns {Promise<Object>} message
 */
export const deleteVehicle = async (vehicleId) => {
  const response = await axios.delete(`${API_BASE_URL}/${vehicleId}`);
  return response.data;
};


export const getAllVehicle = async () => {
  const response = await axios.get(`${API_BASE_URL}/all`);
  return response.data;
};