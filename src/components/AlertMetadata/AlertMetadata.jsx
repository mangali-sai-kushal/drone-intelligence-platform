import React from 'react';
import './AlertMetadata.css';

const AlertMetadata = ({ region, coordinates, detectionRadius, altitude, droneId, speed }) => {
  return (
    <div className="alert-metadata">
      <div className="metadata-item">
        <span className="meta-label">Region</span>
        <span className="meta-value">{region || 'N/A'}</span>
      </div>
      <div className="metadata-item">
        <span className="meta-label">Coordinates</span>
        <span className="meta-value">{coordinates || 'N/A'}</span>
      </div>
      <div className="metadata-item">
        <span className="meta-label">Detection Radius</span>
        <span className="meta-value">{detectionRadius ? `${(detectionRadius / 1000).toFixed(1)} km` : 'N/A'}</span>
      </div>
      <div className="metadata-item">
        <span className="meta-label">Altitude</span>
        <span className="meta-value">{altitude ? `${altitude} m` : 'N/A'}</span>
      </div>
      <div className="metadata-item">
        <span className="meta-label">Drone ID</span>
        <span className="meta-value">{droneId || 'N/A'}</span>
      </div>
      <div className="metadata-item">
        <span className="meta-label">Speed</span>
        <span className="meta-value">{speed ? `${speed} km/h` : 'N/A'}</span>
      </div>
    </div>
  );
};

export default AlertMetadata;
