// src/pages/SearchAndBookPage.jsx
import React, { useState, useEffect } from "react";
import SearchForm from "../components/SearchForm";
import VehicleList from "../components/VehicleList";
import { fetchVehicles } from "../api/vehicleApi";

const SearchAndBookPage = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (values) => {
    setLoading(true);
    try {
      const allVehicles = await fetchVehicles();
      const filtered = allVehicles.filter((v) => {
        return (
          (!values.type ||
            v.type.toLowerCase().includes(values.type.toLowerCase())) &&
          (!values.capacity || v.capacity === values.capacity) &&
          (!values.plateNumber ||
            v.plateNumber
              .toLowerCase()
              .includes(values.plateNumber.toLowerCase()))
        );
      });
      setVehicles(filtered);
    } catch (err) {
      console.error("Search failed:", err);
    } finally {
      setLoading(false);
    }
  };

  // Optionally fetch all vehicles on first load
  useEffect(() => {
    handleSearch({});
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Search and Book Vehicles
      </h1>
      <SearchForm onSearch={handleSearch} />
      {loading ? (
        <p className="text-center mt-4">Loading vehicles...</p>
      ) : (
        <VehicleList vehicles={vehicles} />
      )}
    </div>
  );
};

export default SearchAndBookPage;
