import React from 'react';
import './LiveFeedsWall.css';

const LiveFeedsWall = () => {
  return (
    <div className="media-panel live-feeds-wall">
      <h2 className="media-panel-title">
        <span className="icon">📡</span> Live Surveillance Feeds
      </h2>
      <div className="feeds-grid">
        
        <div className="feed-card main-feed">
          <img src="/media/drone.png" alt="Live Feed" className="feed-video" />
          <div className="feed-overlay">
            <div className="feed-top-bar">
              <span className="rec-indicator"><span className="red-dot"></span> REC</span>
              <span className="feed-title">CAM 01 // SECTOR ALPHA</span>
            </div>
            <div className="feed-bottom-bar">
              <span className="feed-stat">4K / 60FPS</span>
              <span className="feed-stat ai-active">AI OBJECT DETECTION ACTIVE</span>
              <button className="btn-icon expand-btn">⛶</button>
            </div>
          </div>
        </div>

        <div className="feed-side-grid">
          <div className="feed-card small-feed">
            <img src="/media/thermal.png" alt="Thermal Feed" className="feed-video" />
            <div className="feed-overlay">
              <div className="feed-top-bar" style={{ justifyContent: 'flex-end' }}>
                <span className="feed-title thermal">THERMAL CAM 04</span>
              </div>
            </div>
          </div>

          <div className="feed-card small-feed">
            <img src="/media/nightvision.png" alt="Night Vision" className="feed-video" />
            <div className="feed-overlay">
              <div className="feed-top-bar" style={{ justifyContent: 'flex-end' }}>
                <span className="feed-title nv">NVG PERIMETER EAST</span>
              </div>
            </div>
          </div>

          <div className="feed-card small-feed">
            <img src="/media/drone.png" alt="Wide Area Feed" className="feed-video" style={{ objectPosition: 'center top' }} />
            <div className="feed-overlay">
              <div className="feed-top-bar" style={{ justifyContent: 'flex-end' }}>
                <span className="feed-title" style={{ color: '#3b82f6' }}>WIDE AREA FEED</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LiveFeedsWall;
