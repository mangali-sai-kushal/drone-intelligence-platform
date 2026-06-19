import React from 'react';
import './AlertDetailsDashboard.css';
import TacticalMap from '../TacticalMap/TacticalMap';
import EvidenceGallery from '../EvidenceGallery/EvidenceGallery';
import AlertTimeline from '../AlertTimeline/AlertTimeline';
import RecommendedActions from '../RecommendedActions/RecommendedActions';
import AlertMetadata from '../AlertMetadata/AlertMetadata';
import droneCameraImg from '../../assets/drone_camera_feed.png';

const AlertDetailsDashboard = ({ alert, onClose }) => {
  if (!alert) return null;

  return (
    <div className="alert-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <span className="alert-id">Alert ID: #{alert.id.toString().padStart(4, '0')}</span>
          <h2>{alert.type}</h2>
          <span className={`badge sev-${alert.severity?.toLowerCase() || 'info'}`}>{alert.severity}</span>
          <span className={`badge status-${alert.status?.toLowerCase() || 'open'}`}>{alert.status || 'Open'}</span>
        </div>
        <div className="header-right">
          <span className="timestamp">{alert.time}</span>
          <button onClick={onClose} className="close-dashboard-btn">&times;</button>
        </div>
      </header>

      <div className="dashboard-content-grid">
        {/* Hero Section */}
        <section className="dashboard-card hero-section">
          <div className="hero-video-wrapper">
            <img src={droneCameraImg} alt="Drone Feed" className="hero-video" />
            <div className="live-indicator">LIVE</div>
          </div>
          <div className="hero-summary">
            <h3>Incident Summary</h3>
            <p>{alert.type} detected at {alert.location}. Security teams have been notified. Drone {alert.name} is currently tracking the perimeter.</p>
          </div>
        </section>

        {/* Recommended Actions */}
        <section className="dashboard-card actions-section">
          <RecommendedActions severity={alert.severity} />
        </section>

        {/* AI Analysis Panel */}
        <section className="dashboard-card ai-analysis">
          <h3>AI Analysis</h3>
          <div className="ai-stats">
            <div className="stat-box">
              <span className="stat-label">Confidence</span>
              <span className="stat-value highlight-yellow">{alert.confidence ? `${alert.confidence}%` : '92%'}</span>
            </div>
            <div className="stat-box">
              <span className="stat-label">Risk Level</span>
              <span className={`stat-value risk-${alert.risk?.toLowerCase()}`}>{alert.risk}</span>
            </div>
          </div>
          <div className="ai-insights">
            <p><strong>Detected Objects:</strong> Unauthorized Vehicle, 2 Individuals</p>
            <p><strong>Prediction:</strong> Potential perimeter breach at Sector 4</p>
          </div>
        </section>

        {/* Interactive Tactical Map */}
        <section className="dashboard-card map-section">
          <h3>Tactical Map &amp; Surveillance Zone</h3>
          <div className="map-wrapper-dark">
            <TacticalMap alert={alert} />
          </div>
          <AlertMetadata 
            region={alert.region}
            coordinates={`${alert.latitude}, ${alert.longitude}`}
            detectionRadius={alert.detectionRadius}
            altitude={alert.altitude}
            droneId={alert.name}
            speed={alert.speed}
          />
        </section>

        {/* Timeline */}
        <section className="dashboard-card timeline-section">
          <AlertTimeline detectionTime={alert.time} status={alert.status || 'open'} />
        </section>

        {/* Evidence Gallery */}
        <section className="dashboard-card evidence-section">
          <h3>Evidence Gallery</h3>
          <div className="evidence-wrapper-dark">
            <EvidenceGallery />
          </div>
        </section>

        {/* Nearby Resources */}
        <section className="dashboard-card resources-section">
          <h3>Nearby Resources</h3>
          <div className="resource-list">
            <div className="resource-item"><span className="res-icon">🏥</span> Central Hospital (2.4 km)</div>
            <div className="resource-item"><span className="res-icon">🚓</span> North Police Dept (1.1 km)</div>
            <div className="resource-item"><span className="res-icon">🚒</span> Fire Station #4 (3.0 km)</div>
          </div>
        </section>

        {/* Communication & Analytics */}
        <div className="dashboard-split-column">
          <section className="dashboard-card comm-log">
            <h3>Comms Log</h3>
            <div className="log-entries">
              <div className="log-entry sent">Notification sent to Team Alpha</div>
              <div className="log-entry received">Team Alpha acknowledged (ETA: 4m)</div>
            </div>
          </section>

          <section className="dashboard-card analytics-section">
            <h3>Impact Analytics</h3>
            <div className="impact-meter">
              <div className="meter-bar" style={{width: '65%'}}></div>
            </div>
            <span className="impact-score">Severity Score: 65/100</span>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AlertDetailsDashboard;
