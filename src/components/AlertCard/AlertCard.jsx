import React, { useState } from 'react';
import './AlertCard.css';

const AlertCard = ({ alert, onClick }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const sevClass = alert.severity ? `sev-${alert.severity.toLowerCase()}` : 'sev-info';
  const statusClass = alert.status ? `status-${alert.status.toLowerCase()}` : 'status-open';

  // Confidence bar
  const confValue = alert.confidence || 0;
  const blocks = Math.floor(confValue / 10);
  const blockString = '█'.repeat(blocks) + '░'.repeat(10 - blocks);

  const toggleExpand = (e) => {
    e.stopPropagation();
    setIsExpanded(!isExpanded);
  };

  return (
    <div className={`alert-card-wrapper risk-${sevClass} ${isExpanded ? 'expanded' : ''}`}>
      <div className="alert-card" onClick={() => onClick(alert)}>
        <div className="alert-col drone-id-col">
          <button className="expand-btn" onClick={toggleExpand}>
            {isExpanded ? '▼' : '▶'}
          </button>
          {alert.name || 'Unknown'}
        </div>
        <div className="alert-col">{alert.type || 'N/A'}</div>
        <div className="alert-col">{alert.description || 'Alert detected'}</div>
        <div className="alert-col">{alert.gps || 'N/A'}</div>
        <div className="alert-col">{alert.location || 'N/A'}</div>
        <div className="alert-col"><span className={`badge ${sevClass}`}>{alert.severity || 'N/A'}</span></div>
        <div className="alert-col">{alert.time || 'N/A'}</div>
        <div className="alert-col"><span className={`badge ${statusClass}`}>{alert.status || 'Open'}</span></div>
        <div className="alert-col confidence-col">
          <span className="conf-bar">{blockString}</span> {confValue}%
        </div>
      </div>
      {isExpanded && (
        <div className="alert-card-details">
          <div className="detail-section">
            <strong>AI Insights:</strong> Potential threat detected. Drone is currently tracking.
          </div>
          <div className="detail-section">
            <strong>Recommendation:</strong> Dispatch ground unit to {alert.location}.
          </div>
        </div>
      )}
    </div>
  );
};

export default AlertCard;
