import React from 'react';
import { Marker } from 'react-leaflet';
import L from 'leaflet';
import './DroneMarker.css';

const DroneMarker = ({ position, severity }) => {
  const getSeverityClass = (sev) => {
    switch (sev?.toLowerCase()) {
      case 'critical': return 'drone-critical';
      case 'high': return 'drone-high';
      case 'medium': return 'drone-medium';
      case 'low': return 'drone-low';
      default: return 'drone-low';
    }
  };

  const droneIcon = L.divIcon({
    className: 'custom-drone-icon-wrapper',
    html: `
      <div class="drone-marker ${getSeverityClass(severity)}">
        <div class="drone-glow"></div>
        <div class="drone-core">
          <span class="drone-symbol">🚁</span>
        </div>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20]
  });

  return position && position[0] && position[1] ? (
    <Marker position={position} icon={droneIcon} zIndexOffset={1000} />
  ) : null;
};

export default DroneMarker;
