import React from 'react';
import './SystemHealth.css';

const SystemHealth = () => {
  return (
    <div className="glass-panel system-health-module">
      <h3 className="panel-title">
        <span className="icon">⚡</span> System Health
      </h3>
      
      <div className="health-metrics">
        
        {/* AI Detection Engine */}
        <div className="health-block">
          <div className="health-header">
            <span className="h-name">AI Detection Engine</span>
            <span className="h-percent highlight-yellow">100%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill success-fill" style={{ width: '100%' }}></div>
          </div>
          <div className="health-footer">
            <span className="h-status text-success">STATUS: OPERATIONAL</span>
          </div>
        </div>

        {/* Drone Fleet Network */}
        <div className="health-block">
          <div className="health-header">
            <span className="h-name">Drone Fleet Network</span>
            <span className="h-percent text-warning">80%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill warning-fill" style={{ width: '80%' }}></div>
          </div>
          <div className="health-footer">
            <div className="pulse-indicator pulse-warning"></div>
            <span className="h-status text-warning">STATUS: 1 DRONE OFFLINE</span>
          </div>
        </div>

        {/* GPS & Telemetry */}
        <div className="health-block">
          <div className="health-header">
            <span className="h-name">GPS & Telemetry</span>
            <span className="h-percent text-success">98%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill success-fill" style={{ width: '98%' }}></div>
          </div>
          <div className="health-footer">
            <span className="h-status text-success">STATUS: OPTIMAL</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SystemHealth;
