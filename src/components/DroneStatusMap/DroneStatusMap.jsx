import React from 'react';
import './DroneStatusMap.css';

const DroneStatusMap = () => {
  return (
    <div className="drone-status-map">
      <h3>Operational Zone</h3>
      <div className="radar-container">
        <div className="radar-grid"></div>
        <div className="radar-sweep"></div>
        
        {/* Drones */}
        <div className="blip drone-blip" style={{ top: '30%', left: '40%' }}>
          <span className="blip-icon">🚁</span>
          <span className="blip-label">D1</span>
        </div>
        <div className="blip drone-blip" style={{ top: '60%', left: '70%' }}>
          <span className="blip-icon">🚁</span>
          <span className="blip-label">D2</span>
        </div>
        
        {/* Alert Zone */}
        <div className="blip alert-blip" style={{ top: '45%', left: '55%' }}>
          <div className="alert-ring"></div>
          <span className="blip-icon">🚨</span>
        </div>
      </div>
    </div>
  );
};

export default DroneStatusMap;
