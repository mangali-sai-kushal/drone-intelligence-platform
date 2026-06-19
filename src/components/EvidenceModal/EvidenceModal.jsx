import React from 'react';
import './EvidenceModal.css';
import droneCameraImg from '../../assets/drone_camera_feed.png';

const EvidenceModal = ({ evidence, alert, onClose }) => {
  if (!evidence) return null;

  return (
    <div className="evidence-modal-overlay" onClick={onClose}>
      <div className="evidence-modal-container" onClick={e => e.stopPropagation()}>
        <div className="evidence-modal-header">
          <div className="header-left">
            <h2>Evidence Profile: {evidence.id}</h2>
            <span className={`badge status-${evidence.status?.toLowerCase()}`}>{evidence.status}</span>
          </div>
          <button className="close-modal-btn" onClick={onClose}>&times;</button>
        </div>

        <div className="evidence-modal-content">
          <div className="evidence-media-panel">
            <div className="media-wrapper">
              <img src={droneCameraImg} alt="Evidence" className="evidence-media" />
              <div className="crosshair-overlay">
                <div className="crosshair"></div>
              </div>
              <div className="scan-line-horizontal"></div>
            </div>
          </div>

          <div className="evidence-data-panel">
            <div className="data-section">
              <h3>Metadata</h3>
              <div className="data-grid">
                <div className="data-item">
                  <span className="d-label">Drone ID</span>
                  <span className="d-value">{alert?.name || 'Unknown'}</span>
                </div>
                <div className="data-item">
                  <span className="d-label">Coordinates</span>
                  <span className="d-value">{evidence.lat}, {evidence.lng}</span>
                </div>
                <div className="data-item">
                  <span className="d-label">Altitude</span>
                  <span className="d-value">{alert?.altitude || '--'} m</span>
                </div>
                <div className="data-item">
                  <span className="d-label">Speed</span>
                  <span className="d-value">{alert?.speed || '--'} km/h</span>
                </div>
                <div className="data-item">
                  <span className="d-label">Detection Time</span>
                  <span className="d-value">{evidence.time}</span>
                </div>
                <div className="data-item">
                  <span className="d-label">Object Category</span>
                  <span className="d-value capitalize">{evidence.type}</span>
                </div>
              </div>
            </div>

            <div className="data-section ai-analysis-section">
              <h3>AI Analysis</h3>
              <div className="ai-row">
                <span className="d-label">Risk Level</span>
                <span className="d-value risk-high">HIGH</span>
              </div>
              <div className="ai-row">
                <span className="d-label">Confidence</span>
                <span className="d-value highlight-yellow">{evidence.confidence}%</span>
              </div>
              <div className="confidence-meter">
                <div className="confidence-bar" style={{width: `${evidence.confidence}%`}}></div>
              </div>

              <div className="ai-insights">
                <p><strong>Detected Objects:</strong></p>
                <ul>
                  <li>1 {evidence.type}</li>
                  {evidence.type === 'vehicle' && <li>2 Individuals nearby</li>}
                </ul>
                <p><strong>Prediction:</strong> Potential perimeter breach.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EvidenceModal;
