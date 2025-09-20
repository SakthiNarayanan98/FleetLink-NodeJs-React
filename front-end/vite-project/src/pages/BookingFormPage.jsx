import React from "react";
import { useDispatch } from "react-redux";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useParams, useNavigate } from "react-router-dom";
import { createBookingThunk } from "../features/bookings/bookingSlice";

const BookingSchema = Yup.object().shape({
  fromPincode: Yup.string()
    .required("From Pincode is required")
    .matches(/^\d{6}$/, "Must be a valid 6-digit pincode"),
  toPincode: Yup.string()
    .required("To Pincode is required")
    .matches(/^\d{6}$/, "Must be a valid 6-digit pincode"),
  startTime: Yup.date().required("Start Time is required"),
  customerId: Yup.string().required("Customer ID is required"),
});

const BookingFormPage = () => {
  const { vehicleId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (values, { resetForm, setSubmitting }) => {
    dispatch(createBookingThunk({ vehicleId, ...values }))
      .unwrap()
      .then(() => {
        alert("Booking created successfully!");
        resetForm();
        navigate("/bookings");
      })
      .catch((error) => {
        alert(`Error: ${error.message || "Failed to create booking"}`);
      })
      .finally(() => setSubmitting(false));
  };

  return (
    <div className="page-container">
      <div className="form-container">
        <h2>Book Vehicle</h2>

        {/* Vehicle info box */}
        <div className="bg-gray-100 p-3 rounded-md mb-5">
          <strong>Vehicle ID:</strong> {vehicleId}
        </div>

        <Formik
          initialValues={{
            fromPincode: "",
            toPincode: "",
            startTime: "",
            customerId: "",
          }}
          validationSchema={BookingSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="form">
              <div>
                <label>From Pincode</label>
                <Field type="text" name="fromPincode" />
                <ErrorMessage
                  name="fromPincode"
                  component="div"
                  className="error"
                />
              </div>

              <div>
                <label>To Pincode</label>
                <Field type="text" name="toPincode" />
                <ErrorMessage
                  name="toPincode"
                  component="div"
                  className="error"
                />
              </div>

              <div>
                <label>Start Time</label>
                <Field type="datetime-local" name="startTime" />
                <ErrorMessage
                  name="startTime"
                  component="div"
                  className="error"
                />
              </div>

              <div>
                <label>Customer ID</label>
                <Field type="text" name="customerId" />
                <ErrorMessage
                  name="customerId"
                  component="div"
                  className="error"
                />
              </div>

              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Booking..." : "Add Booking"}
              </button>

              <button
                type="button"
                onClick={() => navigate("/vehicles")}
                className="secondary-btn"
              >
                Back to Vehicles
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default BookingFormPage;
