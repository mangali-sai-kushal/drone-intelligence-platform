import React from 'react';
import './MediaAnalytics.css';

const MediaAnalytics = () => {
  return (
    <div className="media-panel media-analytics">
      <h2 className="media-panel-title">
        <span className="icon">📊</span> AI Media Analytics
      </h2>
      
      <div className="analytics-content">
        <div className="analytics-section">
          <h4>Object Detection Breakdown</h4>
          
          <div className="progress-row">
            <div className="progress-labels">
              <span>Vehicles</span>
              <span>1,245 (45%)</span>
            </div>
            <div className="progress-track"><div className="progress-fill" style={{width: '45%'}}></div></div>
          </div>

          <div className="progress-row">
            <div className="progress-labels">
              <span>Humans</span>
              <span>850 (31%)</span>
            </div>
            <div className="progress-track"><div className="progress-fill" style={{width: '31%'}}></div></div>
          </div>

          <div className="progress-row">
            <div className="progress-labels">
              <span>Thermal Anomalies</span>
              <span>420 (15%)</span>
            </div>
            <div className="progress-track"><div className="progress-fill warning" style={{width: '15%'}}></div></div>
          </div>

          <div className="progress-row">
            <div className="progress-labels">
              <span>Unidentified</span>
              <span>240 (9%)</span>
            </div>
            <div className="progress-track"><div className="progress-fill critical" style={{width: '9%'}}></div></div>
          </div>
        </div>

        <div className="analytics-section">
          <h4>Most Active Surveillance Zones</h4>
          <div className="zone-tags">
            <span className="zone-tag critical">Sector Alpha (42%)</span>
            <span className="zone-tag warning">North Fence (28%)</span>
            <span className="zone-tag">Main Access (18%)</span>
            <span className="zone-tag">East Perimeter (12%)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MediaAnalytics;
