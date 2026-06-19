import React, { useMemo, useState } from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

import TacticalGridOverlay from '../TacticalGridOverlay/TacticalGridOverlay';
import DroneMarker from '../DroneMarker/DroneMarker';
import EvidenceMarker from '../EvidenceMarker/EvidenceMarker';
import FlightPath from '../FlightPath/FlightPath';
import DroneRadiusCircle from '../DroneRadiusCircle/DroneRadiusCircle';
import MapLegend from '../MapLegend/MapLegend';
import EvidenceModal from '../EvidenceModal/EvidenceModal';

import './TacticalMap.css';

// Fix Leaflet's default icon issue
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl,
  iconRetinaUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const TacticalMap = ({ alert }) => {
  const [selectedEvidence, setSelectedEvidence] = useState(null);

  const lat = alert?.latitude || 15.8281;
  const lng = alert?.longitude || 78.0373;
  const position = useMemo(() => [lat, lng], [lat, lng]);

  return (
    <div className="tactical-map-container">
      <div className="tactical-map-wrapper">
        <TacticalGridOverlay />
        
        <MapContainer 
          center={position} 
          zoom={14} 
          scrollWheelZoom={true} 
          zoomControl={false} // Disable default zoom controls for tactical look
          style={{ height: '100%', width: '100%', background: '#0a0a0f' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          
          <FlightPath dronePath={alert?.dronePath} objectPath={alert?.objectPath} />
          
          <DroneRadiusCircle center={position} radius={alert?.detectionRadius} severity={alert?.severity} />
          
          <DroneMarker position={position} severity={alert?.severity} />

          {alert?.evidence?.map((ev) => (
            <EvidenceMarker key={ev.id} evidence={ev} onViewDetails={setSelectedEvidence} />
          ))}

        </MapContainer>
        
        <MapLegend />
      </div>

      {selectedEvidence && (
        <EvidenceModal 
          evidence={selectedEvidence} 
          alert={alert} 
          onClose={() => setSelectedEvidence(null)} 
        />
      )}
    </div>
  );
};

export default TacticalMap;
