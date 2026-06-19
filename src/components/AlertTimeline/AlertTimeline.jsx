import React from 'react';
import './AlertTimeline.css';

const AlertTimeline = ({ detectionTime, status }) => {
  const isResolved = status.toLowerCase() === 'resolved';

  return (
    <div className="alert-timeline-container">
      <h3>Incident Timeline</h3>
      <div className="timeline-steps">
        <div className="timeline-step completed">
          <div className="step-indicator"></div>
          <div className="step-content">
            <span className="step-time">{detectionTime || '00:00:00'}</span>
            <span className="step-label">Detection Alert Triggered</span>
          </div>
        </div>
        
        <div className="timeline-step completed">
          <div className="step-indicator"></div>
          <div className="step-content">
            <span className="step-time">T+00:02:15</span>
            <span className="step-label">Drone Deployed</span>
          </div>
        </div>

        <div className="timeline-step completed">
          <div className="step-indicator"></div>
          <div className="step-content">
            <span className="step-time">T+00:05:30</span>
            <span className="step-label">Operator Assigned</span>
          </div>
        </div>

        <div className={`timeline-step ${isResolved ? 'completed' : 'active'}`}>
          <div className="step-indicator"></div>
          <div className="step-content">
            <span className="step-time">T+00:12:45</span>
            <span className="step-label">Investigation Ongoing</span>
          </div>
        </div>

        <div className={`timeline-step ${isResolved ? 'completed' : 'pending'}`}>
          <div className="step-indicator"></div>
          <div className="step-content">
            <span className="step-time">--:--:--</span>
            <span className="step-label">Incident Resolved</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertTimeline;
