import React from 'react';
import './TacticalGridOverlay.css';

const TacticalGridOverlay = () => {
  return (
    <div className="tactical-grid-overlay">
      <div className="grid-pattern"></div>
      <div className="scan-line"></div>
    </div>
  );
};

export default TacticalGridOverlay;
