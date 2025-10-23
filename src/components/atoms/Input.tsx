import React from 'react';

interface InputProps {
  id?: string;
  type?: string;
  placeholder?: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

const Input: React.FC<InputProps> = ({ id, type = 'text', placeholder, value, onChange, className }) => {
  return (
    <input
      id={id}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={className || "border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"}
    />
  );
};

export default Input;