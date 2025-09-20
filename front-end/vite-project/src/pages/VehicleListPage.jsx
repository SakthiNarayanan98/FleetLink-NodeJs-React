import React, { useEffect, useState } from "react";
import { Card, Button, Container } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "../App.css"; // custom CSS file

const VehiclesListPage = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/vehicles/all")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch vehicles");
        return res.json();
      })
      .then((data) => {
        if (data.success) {
          setVehicles(data.data);
        } else {
          throw new Error(data.message || "Failed to load vehicles");
        }
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center mt-8">Loading vehicles...</p>;
  if (error) return <p className="text-center mt-8 text-danger">{error}</p>;

  return (
    <Container className="mt-4 vehicles-container">
      <h1 className="text-center mb-4">🚗 Vehicles List</h1>

      <div className="d-flex justify-content-end mb-3">
        <Button onClick={() => navigate("/vehicles/add")} variant="primary">
          Add Vehicle
        </Button>
      </div>

      {vehicles.length === 0 ? (
        <p className="text-center">No vehicles found.</p>
      ) : (
        vehicles.map((vehicle) => (
          <Card key={vehicle._id} className="vehicle-card shadow-sm">
            <Card.Body>
              <Card.Title className="vehicle-title">
                {vehicle.make} {vehicle.model} ({vehicle.year})
              </Card.Title>
              <Card.Text className="vehicle-details">
                <strong>Registration No:</strong> {vehicle.registrationNumber}
                <br />
                <strong>Capacity:</strong> {vehicle.capacity} kg
                <br />
                <strong>Status:</strong>{" "}
                {vehicle.available ? (
                  <span className="text-success">Available</span>
                ) : (
                  <span className="text-danger">Unavailable</span>
                )}
              </Card.Text>
              <div className="text-end">
                <Button
                  variant="success"
                  onClick={() => navigate(`/book/${vehicle._id}`)}
                >
                  Book
                </Button>
              </div>
            </Card.Body>
          </Card>
        ))
      )}
    </Container>
  );
};

export default VehiclesListPage;
