import React from 'react';
import './LogsFilterPanel.css';

const LogsFilterPanel = () => {
  return (
    <div className="glass-panel logs-filter-panel">
      <div className="filter-row">
        <div className="search-box">
          <span className="icon">🔍</span>
          <input type="text" placeholder="Search logs, events, or IDs..." />
        </div>
        
        <div className="filter-dropdowns">
          <select className="filter-select">
            <option value="">All Severities</option>
            <option value="Critical">Critical</option>
            <option value="Warning">Warning</option>
            <option value="Success">Success</option>
            <option value="Information">Information</option>
          </select>
          
          <select className="filter-select">
            <option value="">All Drones</option>
            <option value="Drone 1">Drone 1</option>
            <option value="Drone 2">Drone 2</option>
            <option value="Drone 3">Drone 3</option>
          </select>
          
          <select className="filter-select">
            <option value="">All Operators</option>
            <option value="Auto-Pilot">Auto-Pilot</option>
            <option value="J. Smith">J. Smith</option>
          </select>
        </div>
      </div>
      
      <div className="filter-row-bottom">
        <div className="chip-filters">
          <span className="filter-label">Quick Filters:</span>
          <button className="log-chip active">All Events</button>
          <button className="log-chip">Unauthorized Entry</button>
          <button className="log-chip">Perimeter Breach</button>
          <button className="log-chip">System Alerts</button>
        </div>
        <div className="date-range">
          <span className="icon">📅</span>
          <select className="filter-select date-select">
            <option>Today</option>
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>Custom Range...</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default LogsFilterPanel;
