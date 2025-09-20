// src/components/BookingConfirmation.jsx
import React from "react";

const BookingConfirmation = ({ message, type, onClose }) => {
  // Choose colors based on message type
  const bgColor = type === "success" ? "bg-green-100" : "bg-red-100";
  const textColor = type === "success" ? "text-green-800" : "text-red-800";
  const borderColor = type === "success" ? "border-green-400" : "border-red-400";

  return (
    <div
      className={`flex justify-between items-center ${bgColor} ${textColor} ${borderColor} border-l-4 p-4 rounded shadow mt-4`}
      role="alert"
    >
      <span>{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          className="ml-4 text-xl font-bold hover:text-gray-700"
        >
          &times;
        </button>
      )}
    </div>
  );
};

export default BookingConfirmation;
