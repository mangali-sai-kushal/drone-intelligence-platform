import React from 'react';
import AlertMap from '../AlertMap/AlertMap';
import EvidenceGallery from '../EvidenceGallery/EvidenceGallery';
import AlertTimeline from '../AlertTimeline/AlertTimeline';
import AlertActions from '../AlertActions/AlertActions';
import './AlertDrawer.css';
import droneCameraImg from '../../assets/drone_camera_feed.png';
import droneMapImg from '../../assets/drone_map_view.png';

const AlertDrawer = ({ alert, onClose }) => {
  if (!alert) return null;

  return (
    <div className="alert-drawer">
      <div className="drawer-header">
        <div className="drawer-title-group">
          <span className="drawer-subtitle">Alert ID: #{alert.id.toString().padStart(4, '0')}</span>
          <h3>{alert.type}</h3>
        </div>
        <button onClick={onClose} className="close-btn">&times;</button>
      </div>
      
      <div className="drawer-content">
        {/* Section 1: Alert Overview */}
        <section className="drawer-section">
          <h4>Overview</h4>
          <div className="overview-grid">
            <div className="overview-item">
              <strong>Drone ID</strong>
              <span>{alert.name}</span>
            </div>
            <div className="overview-item">
              <strong>Severity</strong>
              <span className={`badge sev-${alert.severity?.toLowerCase() || 'info'}`}>{alert.severity}</span>
            </div>
            <div className="overview-item">
              <strong>Status</strong>
              <span className={`badge status-${alert.status?.toLowerCase() || 'open'}`}>{alert.status || 'Open'}</span>
            </div>
            <div className="overview-item">
              <strong>Detection Time</strong>
              <span>{alert.time}</span>
            </div>
          </div>
        </section>

        {/* Section 2: Interactive Map Section */}
        <section className="drawer-section">
          <AlertMap 
            coordinates={alert.gps} 
            areaName={alert.location} 
            region="North Sector" 
          />
        </section>

        {/* Section 4: Timeline */}
        <section className="drawer-section">
          <AlertTimeline detectionTime={alert.time} />
        </section>

        {/* Section 3: Evidence */}
        <section className="drawer-section">
          <EvidenceGallery />
        </section>

        {/* Section 5: Media */}
        <section className="drawer-section">
          <h4>Media</h4>
          <div className="media-placeholder">
            <img src={droneCameraImg} alt="Drone Camera Feed" className="media-feed-image" style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }} />
            <div className="play-icon" style={{ position: 'relative', zIndex: 1 }}>▶</div>
            <span style={{ position: 'relative', zIndex: 1 }}>Live Feed Preview</span>
          </div>
          <div className="media-gallery">
            <div className="media-thumb" style={{ overflow: 'hidden', padding: 0 }}>
              <img src={droneMapImg} alt="Shot 1" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div className="media-thumb" style={{ overflow: 'hidden', padding: 0 }}>
              <img src={droneCameraImg} alt="Shot 2" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div className="media-thumb" style={{ overflow: 'hidden', padding: 0 }}>
              <img src={droneMapImg} alt="Shot 3" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'hue-rotate(90deg)' }} />
            </div>
          </div>
        </section>

        {/* Section 6: AI Insights */}
        <section className="drawer-section ai-insights">
          <h4>AI Insights</h4>
          <div className="insights-content">
            <div className="insight-row">
              <strong>Risk Assessment</strong>
              <span className="risk-level">{alert.risk}</span>
            </div>
            <div className="insight-row">
              <strong>Confidence Score</strong>
              <span className="confidence-score">92%</span>
            </div>
            <div className="insight-recommendation">
              <strong>Recommended Action</strong>
              <p>Dispatch security team to investigate {alert.location}. Monitor live feed for perimeter breach.</p>
            </div>
          </div>
        </section>

        {/* Section 7: Related Alerts */}
        <section className="drawer-section">
          <h4>Related Alerts</h4>
          <div className="related-alert-empty">No related alerts found in this sector within the last 24h.</div>
        </section>

        {/* Section 8: Action Buttons */}
        <section className="drawer-section no-border">
          <AlertActions />
        </section>
      </div>
    </div>
  );
};

export default AlertDrawer;
