// // src/tests/VehicleForm.test.tsx
// import React from "react";
// import { render, screen, fireEvent } from "@testing-library/react";
// import VehicleForm from "../components/VehicleForm";

// describe("VehicleForm Component", () => {
//   const mockOnSubmit = jest.fn();

//   beforeEach(() => {
//     render(<VehicleForm onSubmit={mockOnSubmit} />);
//   });

//   it("renders all input fields", () => {
//     expect(screen.getByPlaceholderText(/Enter vehicle name/i)).toBeInTheDocument();
//     expect(screen.getByPlaceholderText(/Enter vehicle type/i)).toBeInTheDocument();
//     expect(screen.getByPlaceholderText(/Enter license plate/i)).toBeInTheDocument();
//     expect(screen.getByRole("button", { name: /Add Vehicle/i })).toBeInTheDocument();
//   });

//   it("updates input values on change", () => {
//     const nameInput = screen.getByPlaceholderText(/Enter vehicle name/i);
//     fireEvent.change(nameInput, { target: { value: "Car A" } });
//     expect((nameInput as HTMLInputElement).value).toBe("Car A");
//   });

//   it("calls onSubmit with correct values", () => {
//     fireEvent.change(screen.getByPlaceholderText(/Enter vehicle name/i), { target: { value: "Car A" } });
//     fireEvent.change(screen.getByPlaceholderText(/Enter vehicle type/i), { target: { value: "Sedan" } });
//     fireEvent.change(screen.getByPlaceholderText(/Enter license plate/i), { target: { value: "ABC123" } });

//     fireEvent.click(screen.getByRole("button", { name: /Add Vehicle/i }));

//     expect(mockOnSubmit).toHaveBeenCalledTimes(1);
//     expect(mockOnSubmit).toHaveBeenCalledWith({
//       name: "Car A",
//       type: "Sedan",
//       licensePlate: "ABC123",
//     });
//   });
// });
