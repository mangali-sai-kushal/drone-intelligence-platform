import React from 'react';
import './EvidenceFolders.css';

const EvidenceFolders = ({ folders }) => {
  return (
    <div className="media-panel evidence-folders">
      <h2 className="media-panel-title">
        <span className="icon">📁</span> Incident Evidence
      </h2>
      <div className="folders-grid">
        {folders.map(folder => (
          <div key={folder.id} className="folder-card">
            <div className="folder-icon">📂</div>
            <div className="folder-info">
              <h4 className="folder-title">{folder.title}</h4>
              <div className="folder-meta">
                <span className="folder-count">{folder.count} files</span>
                <span className={`folder-threat threat-${folder.threat.toLowerCase()}`}>{folder.threat}</span>
              </div>
              <div className="folder-meta-2">
                <span>{folder.date}</span>
                <span>{folder.drone}</span>
              </div>
              <div className="folder-status">{folder.status}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EvidenceFolders;
