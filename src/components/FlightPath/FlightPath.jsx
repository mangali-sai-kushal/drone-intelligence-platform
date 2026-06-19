import React from 'react';
import { Polyline } from 'react-leaflet';

const FlightPath = ({ dronePath, objectPath }) => {
  return (
    <>
      {/* Cyan Drone Flight Path */}
      {dronePath && dronePath.length > 0 && (
        <Polyline
          positions={dronePath}
          pathOptions={{
            color: '#06b6d4', // Cyan
            weight: 3,
            opacity: 0.8,
            dashArray: '10, 10',
            lineJoin: 'round'
          }}
        />
      )}

      {/* Orange Object Movement Path */}
      {objectPath && objectPath.length > 0 && (
        <Polyline
          positions={objectPath}
          pathOptions={{
            color: '#f97316', // Orange
            weight: 3,
            opacity: 0.8,
            dashArray: '5, 5',
            lineJoin: 'round'
          }}
        />
      )}
    </>
  );
};

export default FlightPath;
