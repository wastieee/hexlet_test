import React from 'react';

const FilterCafes = ({ selectedSubway, onSubwayChange }) => {
  const subwayOptions = [
    {
      name: "Арбатская",
      code: "Arbat",
    },
    {
      name: "Александровский сад",
      code: "Alexanders Garden",
    },
    {
      name: "Московская",
      code: "Moscow",
    },
    {
      name: "Парк Культуры",
      code: "Culture",
    },
    {
      name: "Театральная",
      code: "Theater",
    },
  ];

  return (
    <div className="controls">
      <select 
        name="subway" 
        id="subway"
        value={selectedSubway}
        onChange={(e) => onSubwayChange(e.target.value)}
      >
        <option value="All">Все</option>
        {subwayOptions.map((subway) => (
          <option key={subway.code} value={subway.code}>
            {subway.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FilterCafes;