import { useState } from 'react';

const useForm = (initialState) => {
  const [formData, setFormData] = useState(initialState);

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const reset = () => {
    setFormData(initialState);
  };

  return { formData, handleChange, reset };
};

export default useForm;
