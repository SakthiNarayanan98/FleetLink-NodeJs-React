// src/features/bookings/bookingTypes.js

/**
 * @typedef {Object} Vehicle
 * @property {string} id
 * @property {string} name
 * @property {string} type
 * @property {number} capacity
 * @property {string} plateNumber
 */

/**
 * @typedef {Object} Booking
 * @property {string} id
 * @property {string} vehicleId
 * @property {Vehicle} vehicle
 * @property {string} startDate - ISO date string
 * @property {string} endDate - ISO date string
 */

/**
 * @typedef {Object} BookingState
 * @property {Booking[]} bookings
 * @property {boolean} loading
 * @property {string|null} error
 */

/**
 * @typedef {Object} CreateBookingPayload
 * @property {string} vehicleId
 * @property {string} startDate - ISO date string
 * @property {string} endDate - ISO date string
 */
