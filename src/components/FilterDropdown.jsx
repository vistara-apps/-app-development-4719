import React, { useState } from 'react';
import { ChevronDown, X } from 'lucide-react';

const FilterDropdown = ({ 
  label, 
  options, 
  selectedValues = [], 
  onChange, 
  variant = 'singleSelect',
  placeholder = 'Select...'
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOptionClick = (option) => {
    if (variant === 'multiSelect') {
      const newValues = selectedValues.includes(option)
        ? selectedValues.filter(v => v !== option)
        : [...selectedValues, option];
      onChange(newValues);
    } else {
      onChange(option);
      setIsOpen(false);
    }
  };

  const clearSelection = () => {
    onChange(variant === 'multiSelect' ? [] : '');
  };

  const displayValue = () => {
    if (variant === 'multiSelect') {
      if (selectedValues.length === 0) return placeholder;
      if (selectedValues.length === 1) return selectedValues[0];
      return `${selectedValues.length} selected`;
    } else {
      return selectedValues || placeholder;
    }
  };

  return (
    <div className="relative">
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-2 text-left bg-surface border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary flex items-center justify-between"
      >
        <span className={selectedValues.length === 0 && variant === 'multiSelect' || !selectedValues ? 'text-gray-500' : 'text-gray-900'}>
          {displayValue()}
        </span>
        <div className="flex items-center space-x-2">
          {((variant === 'multiSelect' && selectedValues.length > 0) || (variant === 'singleSelect' && selectedValues)) && (
            <X
              size={16}
              className="text-gray-400 hover:text-gray-600 cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                clearSelection();
              }}
            />
          )}
          <ChevronDown
            size={16}
            className={`text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          />
        </div>
      </button>

      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-surface border border-gray-300 rounded-lg shadow-popover max-h-60 overflow-y-auto">
          {options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleOptionClick(option)}
              className={`w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center justify-between ${
                (variant === 'multiSelect' && selectedValues.includes(option)) ||
                (variant === 'singleSelect' && selectedValues === option)
                  ? 'bg-primary bg-opacity-10 text-primary'
                  : 'text-gray-900'
              }`}
            >
              <span>{option}</span>
              {variant === 'multiSelect' && selectedValues.includes(option) && (
                <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default FilterDropdown;