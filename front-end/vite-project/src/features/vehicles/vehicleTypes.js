// src/features/vehicles/vehicleTypes.js

/**
 * @typedef {Object} Vehicle
 * @property {string} id
 * @property {string} name
 * @property {string} type
 * @property {number} capacity
 * @property {string} plateNumber
 */

/**
 * @typedef {Object} VehicleState
 * @property {Vehicle[]} vehicles
 * @property {boolean} loading
 * @property {string|null} error
 */

/**
 * @typedef {Object} CreateVehiclePayload
 * @property {string} name
 * @property {string} type
 * @property {number} capacity
 * @property {string} plateNumber
 */
