// src/utils/formatDate.js

/**
 * Formats an ISO date string to "DD-MM-YYYY" or a custom format
 * @param {string} isoDate - ISO date string (e.g., "2025-09-19T10:30:00Z")
 * @param {Intl.DateTimeFormatOptions} [options] - Optional Intl.DateTimeFormat options
 * @returns {string} formatted date string
 */
export const formatDate = (isoDate, options) => {
  try {
    const date = new Date(isoDate);

    if (isNaN(date.getTime())) {
      return ""; // Invalid date
    }

    // Default format: DD-MM-YYYY
    if (!options) {
      const day = String(date.getDate()).padStart(2, "0");
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const year = date.getFullYear();
      return `${day}-${month}-${year}`;
    }

    // Use Intl.DateTimeFormat if options provided
    return new Intl.DateTimeFormat("en-GB", options).format(date);
  } catch (err) {
    console.error("Error formatting date:", err);
    return "";
  }
};
