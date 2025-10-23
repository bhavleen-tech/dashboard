import React from 'react';
import Input from '../atoms/Input';
import Label from '../atoms/Label';

interface FilterInputProps {
  threshold: number;
  onThresholdChange: (value: number) => void;
}

const FilterInput: React.FC<FilterInputProps> = ({ threshold, onThresholdChange }) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(event.target.value);
    onThresholdChange(isNaN(value) ? 0 : value);
  };

  return (
    <div className="flex items-center">
      <Label htmlFor="sales-threshold" text="Sales Threshold:" />
      <Input
        id="sales-threshold"
        type="number"
        value={threshold}
        onChange={handleChange}
        className="ml-2"
      />
    </div>
  );
};

export default FilterInput;