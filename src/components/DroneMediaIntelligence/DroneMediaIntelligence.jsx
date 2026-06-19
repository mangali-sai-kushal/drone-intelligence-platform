import React from 'react';
import './DroneMediaIntelligence.css';

const DroneMediaIntelligence = ({ drones }) => {
  return (
    <div className="media-panel drone-media-panel">
      <h2 className="media-panel-title">
        <span className="icon">🚁</span> Active Drone Media
      </h2>
      <div className="drone-media-grid">
        {drones.map(drone => (
          <div key={drone.id} className="drone-media-card">
            <div className="drone-media-header">
              <div className="drone-id-block">
                <span className="icon">🚁</span>
                <span className="drone-id-text">{drone.id}</span>
              </div>
              <span className="drone-status">{drone.status}</span>
            </div>
            
            <div className="drone-telemetry">
              <span>🔋 {drone.battery}%</span>
              <span>📶 {drone.signal}%</span>
              <span>📍 {drone.location}</span>
            </div>

            <div className="drone-cam-mode">📷 Mode: <span className="mode-text">{drone.cameraMode}</span></div>

            <div className="drone-gallery-strip">
              {drone.recentCaptures.map((img, i) => (
                <img key={i} src={img} alt="Capture" className="strip-img" />
              ))}
            </div>

            <div className="drone-media-actions">
              <button className="btn-secondary btn-sm">View Feed</button>
              <button className="btn-secondary btn-sm">Gallery</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DroneMediaIntelligence;
