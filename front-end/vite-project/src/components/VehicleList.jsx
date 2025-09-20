// src/pages/VehicleListPage.jsx
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchVehiclesThunk } from "../features/vehicles/vehicleSlice";

const VehicleListPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { vehicles, loading, error } = useSelector((state) => state.vehicles);

  useEffect(() => {
    dispatch(fetchVehiclesThunk());
  }, [dispatch]);

  if (loading) return <p className="text-center">Loading vehicles...</p>;
  if (error) return <p className="text-center text-red-600">{error}</p>;

  return (
    <div className="min-h-screen bg-red-1000 p-8">
      <h1 className="text-2xl font-bold mb-6 text-center">Vehicle List</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {vehicles.map((vehicle) => (
          <div
            key={vehicle.id}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
          >
            <h2 className="text-lg font-bold">
              {vehicle.make} {vehicle.model} ({vehicle.year})
            </h2>
            <p>Capacity: {vehicle.capacity}</p>
            <p>Registration: {vehicle.registrationNumber}</p>
            <button
               onClick={() => navigate(`/book/${vehicle.id}`)}
              className="mt-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Book
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VehicleListPage;
