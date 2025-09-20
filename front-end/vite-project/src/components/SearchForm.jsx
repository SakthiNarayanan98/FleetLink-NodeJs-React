// src/components/SearchForm.jsx
import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

// Validation schema
const SearchSchema = Yup.object().shape({
  type: Yup.string(),
  capacity: Yup.number()
    .positive("Capacity must be positive")
    .integer("Capacity must be an integer")
    .nullable(),
  plateNumber: Yup.string(),
});

const SearchForm = ({ onSearch }) => {
  const initialValues = {
    type: "",
    capacity: undefined,
    plateNumber: "",
  };

  const handleSubmit = (values, { setSubmitting }) => {
    onSearch(values);
    setSubmitting(false);
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Search Vehicles</h2>
      <Formik
        initialValues={initialValues}
        validationSchema={SearchSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className="space-y-4">
            <div>
              <label className="block mb-1 font-medium">Vehicle Type</label>
              <Field
                type="text"
                name="type"
                className="w-full border rounded px-3 py-2"
              />
              <ErrorMessage
                name="type"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Capacity</label>
              <Field
                type="number"
                name="capacity"
                className="w-full border rounded px-3 py-2"
              />
              <ErrorMessage
                name="capacity"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Plate Number</label>
              <Field
                type="text"
                name="plateNumber"
                className="w-full border rounded px-3 py-2"
              />
              <ErrorMessage
                name="plateNumber"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 transition"
            >
              {isSubmitting ? "Searching..." : "Search"}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default SearchForm;
