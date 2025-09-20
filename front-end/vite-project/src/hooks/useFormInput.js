// src/hooks/useFormInput.js
import { useState } from "react";

/**
 * Custom hook to manage form input state
 * @param {any} initialValue - initial value of the input
 */
export const useFormInput = (initialValue) => {
  const [value, setValue] = useState(initialValue);

  // Handle input change
  const onChange = (e) => {
    setValue(e.target.value);
  };

  // Reset input to initial value
  const reset = () => setValue(initialValue);

  return {
    value,
    setValue,
    onChange,
    reset,
  };
};
