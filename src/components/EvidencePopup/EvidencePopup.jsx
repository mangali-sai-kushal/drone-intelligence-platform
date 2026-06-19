import React from 'react';
import './EvidencePopup.css';

const EvidencePopup = ({ evidence, onViewDetails }) => {
  return (
    <div className="custom-evidence-popup">
      <div className="popup-header">
        <span className="evidence-id">ID: {evidence.id}</span>
        <span className={`status-badge status-${evidence.status?.toLowerCase()}`}>{evidence.status}</span>
      </div>
      
      <div className="popup-body">
        <div className="popup-thumbnail">
          {/* Mock thumbnail for now based on type */}
          {evidence.type === 'vehicle' && <span className="mock-img">🚙</span>}
          {evidence.type === 'person' && <span className="mock-img">👤</span>}
          {evidence.type === 'unknown' && <span className="mock-img">❓</span>}
        </div>
        <div className="popup-details">
          <p><strong>Type:</strong> <span className="capitalize">{evidence.type}</span></p>
          <p><strong>Confidence:</strong> {evidence.confidence}%</p>
          <p><strong>Time:</strong> {evidence.time}</p>
        </div>
      </div>
      
      <div className="popup-footer">
        <button className="view-evidence-btn" onClick={() => onViewDetails(evidence)}>
          VIEW EVIDENCE
        </button>
      </div>
    </div>
  );
};

export default EvidencePopup;
