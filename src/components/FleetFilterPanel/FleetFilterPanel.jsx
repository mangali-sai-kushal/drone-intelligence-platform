import React, { useMemo } from "react";
import { Search, Filter, RotateCcw } from "lucide-react";
import "./FleetFilterPanel.css";

export default function FleetFilterPanel({
  drones,
  searchQuery,
  setSearchQuery,
  filters,
  setFilters,
  theme = "dark"
}) {
  // Extract unique values from the dataset to populate dropdowns dynamically
  const uniqueModels = useMemo(() => {
    return Array.from(new Set(drones.map((d) => d.model).filter(Boolean)));
  }, [drones]);

  const uniquePilots = useMemo(() => {
    return Array.from(new Set(drones.map((d) => d.pilot).filter(Boolean)));
  }, [drones]);

  const uniqueMissions = useMemo(() => {
    return Array.from(new Set(drones.map((d) => d.mission).filter(Boolean)));
  }, [drones]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value
    }));
  };

  const handleReset = () => {
    setSearchQuery("");
    setFilters({
      status: "ALL",
      model: "ALL",
      pilot: "ALL",
      mission: "ALL",
      battery: "ALL"
    });
  };

  return (
    <div className={`fleet-filter-panel glass-panel theme-${theme}`}>
      <div className="filter-row">
        {/* Search Input */}
        <div className="filter-item search-box-wrapper">
          <label className="filter-label">Search Drones</label>
          <div className="search-input-container">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder="Search by ID, Name, Pilot..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        {/* Status Filter */}
        <div className="filter-item">
          <label className="filter-label">Status</label>
          <select
            value={filters.status}
            onChange={(e) => handleFilterChange("status", e.target.value)}
            className="filter-select"
          >
            <option value="ALL">All Statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="IDLE">Idle</option>
            <option value="MAINTENANCE">Maintenance</option>
            <option value="OFFLINE">Offline</option>
          </select>
        </div>

        {/* Model Filter */}
        <div className="filter-item">
          <label className="filter-label">Drone Model</label>
          <select
            value={filters.model}
            onChange={(e) => handleFilterChange("model", e.target.value)}
            className="filter-select"
          >
            <option value="ALL">All Models</option>
            {uniqueModels.map((model) => (
              <option key={model} value={model}>
                {model}
              </option>
            ))}
          </select>
        </div>

        {/* Pilot Filter */}
        <div className="filter-item">
          <label className="filter-label">Assigned Pilot</label>
          <select
            value={filters.pilot}
            onChange={(e) => handleFilterChange("pilot", e.target.value)}
            className="filter-select"
          >
            <option value="ALL">All Pilots</option>
            {uniquePilots.map((pilot) => (
              <option key={pilot} value={pilot}>
                {pilot}
              </option>
            ))}
          </select>
        </div>

        {/* Battery Filter */}
        <div className="filter-item">
          <label className="filter-label">Battery Level</label>
          <select
            value={filters.battery}
            onChange={(e) => handleFilterChange("battery", e.target.value)}
            className="filter-select"
          >
            <option value="ALL">All Levels</option>
            <option value="LOW">Critical (&lt; 20%)</option>
            <option value="MEDIUM">Medium (20% - 50%)</option>
            <option value="HIGH">High (&gt; 50%)</option>
          </select>
        </div>

        {/* Reset Button */}
        <div className="filter-item reset-btn-wrapper">
          <button onClick={handleReset} className="filter-reset-btn" title="Reset Filters">
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </div>
    </div>
  );
}
