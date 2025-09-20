// // src/tests/BookingFlow.test.tsx
// import React from "react";
// import { render, screen, fireEvent, waitFor } from "@testing-library/react";
// import { Provider } from "react-redux";
// import configureStore from "redux-mock-store";
// import BookingPage from "../pages/BookingPage";
// import { addBooking } from "../features/bookings/bookingSlice";

// const mockStore = configureStore([]);
// jest.mock("../features/bookings/bookingSlice", () => ({
//   addBooking: jest.fn(() => ({ type: "bookings/addBooking" })),
// }));

// describe("Booking Flow", () => {
//   let store: any;

//   beforeEach(() => {
//     store = mockStore({
//       bookings: { bookings: [], loading: false, error: null },
//       vehicles: { vehicles: [{ id: "1", name: "Car A", type: "Sedan", licensePlate: "ABC123" }] },
//     });

//     render(
//       <Provider store={store}>
//         <BookingPage />
//       </Provider>
//     );
//   });

//   it("renders booking page correctly", () => {
//     expect(screen.getByText(/Book a Vehicle/i)).toBeInTheDocument();
//     expect(screen.getByText(/Car A/i)).toBeInTheDocument();
//   });

//   it("submits booking and updates store", async () => {
//     fireEvent.change(screen.getByLabelText(/Select Vehicle/i), { target: { value: "1" } });
//     fireEvent.change(screen.getByLabelText(/Booking Date/i), { target: { value: "2025-09-20" } });

//     fireEvent.click(screen.getByRole("button", { name: /Confirm Booking/i }));

//     await waitFor(() => {
//       expect(addBooking).toHaveBeenCalledTimes(1);
//       expect(addBooking).toHaveBeenCalledWith({
//         vehicleId: "1",
//         date: "2025-09-20",
//       });
//     });
//   });
// });
