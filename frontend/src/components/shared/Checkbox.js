import React from 'react';

function Checkbox({ children, type = 'checkbox', ...props }) {
  const inputClassName = type === 'radio' 
    ? 'form-radio h-5 w-5 text-blue-500' 
    : 'form-checkbox h-5 w-5 text-blue-500';
  
  return (
    <label className="flex items-center">
      <input type={type} className={inputClassName} {...props} />
      <span className="ml-2">{children}</span>
    </label>
  );
}

export default Checkbox;
