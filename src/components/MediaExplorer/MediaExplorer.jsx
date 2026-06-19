import React from 'react';
import './MediaExplorer.css';

const MediaExplorer = ({ items }) => {
  return (
    <div className="media-panel media-explorer">
      <h2 className="media-panel-title">
        <span className="icon">🗂️</span> Media Explorer
      </h2>
      
      <div className="media-filter-bar">
        <div className="search-box">
          <span className="icon">🔍</span>
          <input type="text" placeholder="Search Media, Tags, or Drones..." />
        </div>
        <div className="filter-dropdowns">
          <select className="filter-select"><option>All Dates</option></select>
          <select className="filter-select"><option>All Drones</option></select>
          <select className="filter-select"><option>All Locations</option></select>
          <select className="filter-select"><option>Sort by: Newest</option></select>
        </div>
      </div>
      
      <div className="media-chips">
        <button className="log-chip active">All Media</button>
        <button className="log-chip">Images</button>
        <button className="log-chip">Videos</button>
        <button className="log-chip">Audio</button>
        <button className="log-chip">Thermal Camera</button>
        <button className="log-chip">Night Vision</button>
        <button className="log-chip">Live Streams</button>
        <button className="log-chip">AI Captures</button>
        <button className="log-chip">Evidence Files</button>
      </div>

      <div className="media-grid">
        {items.map(item => (
          <div key={item.id} className="media-card">
            <div className="media-thumbnail-container">
              <img src={item.thumbnail} alt={item.type} className="media-thumbnail" />
              <div className="media-badges">
                <span className={`media-badge type-${item.type.toLowerCase().replace(' ', '-')}`}>
                  {item.type}
                </span>
                {item.duration !== '--:--' && <span className="media-duration">{item.duration}</span>}
              </div>
              <div className="media-hover-overlay" style={{ flexDirection: 'column', padding: '8px' }}>
                <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                  <button className="btn-icon">👁️ View</button>
                  <button className="btn-icon">⬇️ Download</button>
                  <button className="btn-icon">🔗 Share</button>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button className="btn-icon">📋 Add to Report</button>
                  <button className="btn-icon">ℹ️ View Metadata</button>
                </div>
              </div>
            </div>
            <div className="media-info">
              <div className="media-info-header">
                <span className="media-drone-id">{item.droneId}</span>
                <span className="media-threat score-high">Threat: {item.threatScore}</span>
              </div>
              <div className="media-timestamp">{item.timestamp.replace('T', ' ').replace('Z', '')}</div>
              <div className="media-location">📍 {item.location}</div>
              {item.aiDetection !== 'None' && (
                <div className="media-ai-label">🤖 AI: {item.aiDetection}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MediaExplorer;
