import React from "react";
import { useDispatch } from "react-redux";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { addVehicleThunk } from "../features/vehicles/vehicleSlice";
import { useNavigate } from "react-router-dom";

const VehicleSchema = Yup.object().shape({
  make: Yup.string().required("Make is required"),
  model: Yup.string().required("Model is required"),
  year: Yup.number()
    .required("Year is required")
    .min(1900, "Enter valid year")
    .max(new Date().getFullYear(), "Year cannot be in future"),
  registrationNumber: Yup.string()
    .required("Registration number is required")
    .matches(/^[A-Z0-9-]+$/, "Invalid format"),
  capacity: Yup.number()
    .required("Capacity is required")
    .positive("Must be positive")
    .integer("Must be an integer"),
});

const VehicleForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (values, { resetForm, setSubmitting }) => {
    dispatch(addVehicleThunk(values))
      .unwrap()
      .then(() => {
        alert("Vehicle added successfully!");
        resetForm();
        navigate("/vehicles");
      })
      .catch((error) => {
        alert(`Error: ${error.message || "Failed to add vehicle"}`);
      })
      .finally(() => setSubmitting(false));
  };

  return (
    <div className="page-container">
      <div className="form-container">
        <h2>Add New Vehicle</h2>
        <Formik
          initialValues={{
            make: "",
            model: "",
            year: "",
            registrationNumber: "",
            capacity: "",
          }}
          validationSchema={VehicleSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="form">
              <div>
                <label>Make</label>
                <Field type="text" name="make" />
                <ErrorMessage name="make" component="div" className="error" />
              </div>

              <div>
                <label>Model</label>
                <Field type="text" name="model" />
                <ErrorMessage name="model" component="div" className="error" />
              </div>

              <div>
                <label>Year</label>
                <Field type="number" name="year" />
                <ErrorMessage name="year" component="div" className="error" />
              </div>

              <div>
                <label>Registration Number</label>
                <Field type="text" name="registrationNumber" />
                <ErrorMessage
                  name="registrationNumber"
                  component="div"
                  className="error"
                />
              </div>

              <div>
                <label>Capacity</label>
                <Field type="number" name="capacity" />
                <ErrorMessage
                  name="capacity"
                  component="div"
                  className="error"
                />
              </div>

              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Add Vehicle"}
              </button>

              <button
                type="button"
                onClick={() => navigate("/bookings")}
                className="secondary-btn"
              >
                Go to Booking
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default VehicleForm;
