import React from "react";
import { Card, Container } from "react-bootstrap";

const BookingCard = ({ booking }) => {
  return (
    <Container className="mt-4 vehicles-container">
      <Card className="mb-4 shadow-sm">
        <Card.Body>
          <Card.Title className="vehicle-title">
            Booking #{booking._id.slice(-6)}
          </Card.Title>

          <Card.Text className="vehicle-details">
            <p>
              🚗 <strong>Vehicle:</strong> {booking.vehicleId?.make}{" "}
              {booking.vehicleId?.model} ({booking.vehicleId?.year})
            </p>
            <p>
              🔢 <strong>Reg. No:</strong> {booking.vehicleId?.registrationNumber}
            </p>
            <p>
              🧑 <strong>Customer ID:</strong> {booking.customerId}
            </p>
            <p>
              📍 <strong>From:</strong> {booking.fromPincode} → <strong>To:</strong>{" "}
              {booking.toPincode}
            </p>
            <p>
              🕒 <strong>Start:</strong> {new Date(booking.startTime).toLocaleString()}
            </p>
            <p>
              🕔 <strong>End:</strong> {new Date(booking.endTime).toLocaleString()}
            </p>
            <p>
              ⏱ <strong>Duration:</strong> {booking.duration} mins
            </p>
            <p>
              📌 <strong>Status:</strong>{" "}
              <span
                className={`inline-block px-2 py-1 rounded-md text-xs font-semibold ${
                  booking.status === "booked"
                    ? "bg-success text-white"
                    : booking.status === "cancelled"
                    ? "bg-danger text-white"
                    : "bg-warning text-dark"
                }`}
              >
                {booking.status}
              </span>
            </p>
          </Card.Text>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default BookingCard;
