import React, { useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import DroneRadiusCircle from '../DroneRadiusCircle/DroneRadiusCircle';
import './AlertMap.css';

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

const AlertMap = ({ latitude, longitude, radius, severity, areaName }) => {
  const lat = latitude || 15.8281;
  const lng = longitude || 78.0373;
  const position = useMemo(() => [lat, lng], [lat, lng]);

  return (
    <div className="alert-map-container">
      <div className="map-wrapper" style={{ height: '300px', width: '100%', borderRadius: '4px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
        <MapContainer center={position} zoom={14} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          <Marker position={position}>
            <Popup>
              {areaName} <br />
              {latitude}, {longitude}
            </Popup>
          </Marker>
          <DroneRadiusCircle center={position} radius={radius} severity={severity} />
        </MapContainer>
      </div>
    </div>
  );
};

export default AlertMap;
