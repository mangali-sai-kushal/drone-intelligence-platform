import React, { useEffect, useState } from 'react';
import { useMap, Circle, Tooltip } from 'react-leaflet';
import './DroneRadiusCircle.css';

const DroneRadiusCircle = ({ center, radius, severity }) => {
  const map = useMap();
  const lat = center ? center[0] : null;
  const lng = center ? center[1] : null;
  const [flash, setFlash] = useState(true);

  useEffect(() => {
    if (lat && lng) {
      map.flyTo([lat, lng], 14, { animate: true, duration: 1 });
      setFlash(true);
      const timer = setTimeout(() => setFlash(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [lat, lng, map]);

  const getColor = (sev) => {
    switch (sev?.toLowerCase()) {
      case 'critical': return '#ef4444'; // Red
      case 'high': return '#f97316';     // Orange
      case 'medium': return '#eab308';   // Yellow
      case 'low': return '#3b82f6';      // Blue
      default: return '#3b82f6';
    }
  };

  const color = getColor(severity);
  const km = radius ? (radius / 1000).toFixed(1) : 10;

  return (
    <Circle 
      center={center} 
      pathOptions={{ 
        color, 
        fillColor: color, 
        fillOpacity: flash ? 0.4 : 0.1, 
        weight: 2,
        dashArray: '5, 10',
        className: flash ? 'circle-flash pulse-anim' : 'pulse-anim'
      }} 
      radius={radius || 10000} 
    >
      <Tooltip permanent direction="center" className="tactical-zone-tooltip">
        <div className="tooltip-content">
          <strong>ALERT ZONE</strong>
          <span>{km} KM</span>
        </div>
      </Tooltip>
    </Circle>
  );
};

export default DroneRadiusCircle;
