import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AddVehiclePage from "./pages/AddVehiclePage";
import VehicleListPage from "./pages/VehicleListPage";
import SearchAndBookPage from "./pages/SearchAndBookPage";
import BookingListPage from "./pages/BookingPage";
import BookingFormPage from "./pages/BookingFormPage";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/add-vehicle" />} />
        <Route path="/add-vehicle" element={<AddVehiclePage />} />
        <Route path="/vehicles" element={<VehicleListPage />} />
        <Route path="/search-book" element={<SearchAndBookPage />} />
        <Route path="/bookings" element={<BookingListPage />} />
        <Route path="/book/:vehicleId" element={<BookingFormPage />} />
        <Route path="*" element={<h2>Page Not Found</h2>} />
      </Routes>
    </Router>
  );
};

export default App;
