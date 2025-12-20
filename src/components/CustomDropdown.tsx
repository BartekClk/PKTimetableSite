import React, { useState, useEffect, useRef } from 'react';

interface Data {
  name: string;
  value: string;
}

interface CustomDropdownProps {
  title: string;
  data: Data[];
  currentValue: string;
  onChange: (value: string) => void;
}

const CustomDropdown: React.FC<CustomDropdownProps> = ({ title, data, currentValue, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedItem = data.find(f => f.name === currentValue) || data[0];

  const toggleDropdown = () => setIsOpen(!isOpen);

  const handleSelect = (name: string) => {
    onChange(name);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    
    <div className="modal__item">
      <p onClick={toggleDropdown}>{title}</p>
      <div className={`custom-select ${isOpen ? 'is-open' : ''}`} ref={dropdownRef}>
        <div className="custom-select__trigger" onClick={toggleDropdown}>
          <span>{selectedItem ? selectedItem.value : 'Wybierz...'}</span>
          <div className="arrow"></div>
        </div>
        
        {isOpen && (
          <div className="custom-select__options">
            {data.map((name, index) => (
              <div 
                key={index} 
                className={`custom-select__option ${name.name === currentValue ? 'selected' : ''}`} 
                onClick={() => handleSelect(name.name)}
              >
                {name.value}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomDropdown;