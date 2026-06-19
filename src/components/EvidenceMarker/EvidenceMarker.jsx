import React from 'react';
import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import EvidencePopup from '../EvidencePopup/EvidencePopup';
import './EvidenceMarker.css';

const EvidenceMarker = ({ evidence, onViewDetails }) => {
  const getIconConfig = (type) => {
    switch (type?.toLowerCase()) {
      case 'vehicle': return { icon: '🚙', color: '#f59e0b' }; // Orange
      case 'person': return { icon: '👤', color: '#10b981' };  // Green
      case 'weapon': return { icon: '⚔️', color: '#ef4444' };  // Red
      case 'drone': return { icon: '🛸', color: '#3b82f6' };   // Blue
      case 'unknown':
      default: return { icon: '❓', color: '#9ca3af' };        // Gray
    }
  };

  const config = getIconConfig(evidence.type);

  const evidenceIcon = L.divIcon({
    className: 'custom-evidence-icon-wrapper',
    html: `
      <div class="evidence-marker" style="border-color: ${config.color}">
        <span class="evidence-symbol">${config.icon}</span>
      </div>
    `,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -16]
  });

  return (
    <Marker position={[evidence.lat, evidence.lng]} icon={evidenceIcon} zIndexOffset={800}>
      <Popup>
        <EvidencePopup evidence={evidence} onViewDetails={onViewDetails} />
      </Popup>
    </Marker>
  );
};

export default EvidenceMarker;
