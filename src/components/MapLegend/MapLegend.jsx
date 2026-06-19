import React from 'react';
import './MapLegend.css';

const MapLegend = () => {
  return (
    <div className="tactical-map-legend">
      <h4>Tactical Overlay</h4>
      <div className="legend-items">
        <div className="l-item">
          <span className="l-icon drone-icon"></span>
          <span className="l-text">Drone Position</span>
        </div>
        <div className="l-item">
          <span className="l-icon alert-icon"></span>
          <span className="l-text">Alert Zone</span>
        </div>
        <div className="l-item">
          <span className="l-icon veh-icon">🚙</span>
          <span className="l-text">Vehicle</span>
        </div>
        <div className="l-item">
          <span className="l-icon per-icon">👤</span>
          <span className="l-text">Person</span>
        </div>
        <div className="l-item">
          <span className="l-icon threat-icon">⚔️</span>
          <span className="l-text">Threat Object</span>
        </div>
      </div>
    </div>
  );
};

export default MapLegend;
