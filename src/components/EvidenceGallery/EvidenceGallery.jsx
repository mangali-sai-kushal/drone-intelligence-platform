import React, { useState } from 'react';
import './EvidenceGallery.css';

import droneMapImg from '../../assets/drone_map_view.png';
import droneCameraImg from '../../assets/drone_camera_feed.png';

const evidenceData = [
  { id: 1, type: 'image', title: 'Perimeter_Shot_1.jpg', src: droneMapImg },
  { id: 2, type: 'image', title: 'Thermal_Scan.jpg', src: droneCameraImg },
  { id: 3, type: 'video', title: 'Drone_Feed_Rec.mp4' },
  { id: 4, type: 'document', title: 'Incident_Report.pdf' },
  { id: 5, type: 'image', title: 'Suspect_Face.jpg', src: droneCameraImg },
  { id: 6, type: 'video', title: 'Pursuit_Footage.mp4' }
];

const EvidenceGallery = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  
  const filters = ['All', 'Images', 'Videos', 'Documents'];

  const filteredEvidence = evidenceData.filter(item => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Images' && item.type === 'image') return true;
    if (activeFilter === 'Videos' && item.type === 'video') return true;
    if (activeFilter === 'Documents' && item.type === 'document') return true;
    return false;
  });

  return (
    <div className="evidence-gallery">
      <div className="evidence-filters">
        {filters.map(filter => (
          <button 
            key={filter} 
            className={`evidence-filter-btn ${activeFilter === filter ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      <div className="gallery-grid">
        {filteredEvidence.map(item => (
          <div key={item.id} className={`gallery-item ${item.type}-item`} style={item.type === 'image' ? { overflow: 'hidden', padding: 0 } : {}}>
            {item.type === 'image' ? (
              <>
                <img src={item.src} alt={item.title} style={{ width: '100%', height: 'calc(100% - 24px)', objectFit: 'cover' }} />
                <span className="ev-label" style={{ padding: '4px', fontSize: '10px' }}>{item.title}</span>
              </>
            ) : item.type === 'video' ? (
              <>
                <span className="ev-icon">🎥</span>
                <span className="ev-label">{item.title}</span>
              </>
            ) : (
              <>
                <span className="ev-icon">📄</span>
                <span className="ev-label">{item.title}</span>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default EvidenceGallery;
