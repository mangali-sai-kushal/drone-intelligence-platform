import React from 'react';
import './FilterPanel.css';

const FilterPanel = ({ activeFilter = 'All', onFilterChange }) => {
  const filters = ['All', 'Critical', 'High', 'Medium', 'Low', 'Open', 'Resolved'];

  return (
    <div className="filter-panel">
      {filters.map(filter => (
        <button 
          key={filter}
          className={`filter-chip ${activeFilter === filter ? 'active' : ''}`}
          onClick={() => onFilterChange && onFilterChange(filter)}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

export default FilterPanel;
