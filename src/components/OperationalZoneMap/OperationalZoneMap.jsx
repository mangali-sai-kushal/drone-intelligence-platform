import React, { useState, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Tooltip, CircleMarker } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './OperationalZoneMap.css';
import { alerts } from '../../Data/alerts';

// Custom Drone Icon
const createDroneIcon = (label) => {
  return L.divIcon({
    className: 'custom-drone-icon',
    html: `<div class="drone-marker">
             <span class="d-icon">🚁</span>
             <span class="d-label">${label}</span>
           </div>`,
    iconSize: [40, 40],
    iconAnchor: [20, 20]
  });
};

const OperationalZoneMap = ({ onRegionClick, selectedRegion }) => {
  const [viewMode, setViewMode] = useState('live'); // 'live', 'heatmap', 'historical'

  // Group alerts into regional hotspots
  const hotspots = useMemo(() => {
    const groups = {};
    alerts.forEach(alert => {
      if (!groups[alert.region]) {
        groups[alert.region] = {
          region: alert.region,
          lat: alert.latitude,
          lng: alert.longitude,
          totalAlerts: 0,
          criticalAlerts: 0,
          lastDetected: alert.time,
          highestSeverity: 'low'
        };
      }
      groups[alert.region].totalAlerts++;
      
      const sev = alert.severity.toLowerCase();
      if (sev === 'critical') {
        groups[alert.region].criticalAlerts++;
        groups[alert.region].highestSeverity = 'critical';
      } else if (sev === 'high' && groups[alert.region].highestSeverity !== 'critical') {
        groups[alert.region].highestSeverity = 'high';
      } else if (sev === 'medium' && ['low', 'medium'].includes(groups[alert.region].highestSeverity)) {
        groups[alert.region].highestSeverity = 'medium';
      }
    });
    return Object.values(groups);
  }, []);

  const getHotspotColor = (severity) => {
    if (severity === 'critical' || severity === 'high') return '#ef4444'; // Red
    if (severity === 'medium') return '#f59e0b'; // Orange
    return '#eab308'; // Yellow
  };

  const getHotspotRadius = (totalAlerts) => {
    return 20 + (totalAlerts * 5); // Dynamic radius based on density
  };

  return (
    <div className="operational-zone-map glass-panel">
      <div className="map-header">
        <h3 className="panel-title">
          <span className="icon">🛰️</span> Operational Zone
        </h3>
        
        <div className="map-toggles">
          <button 
            className={`toggle-btn ${viewMode === 'live' ? 'active' : ''}`}
            onClick={() => setViewMode('live')}
          >
            Live Drones
          </button>
          <button 
            className={`toggle-btn ${viewMode === 'heatmap' ? 'active' : ''}`}
            onClick={() => setViewMode('heatmap')}
          >
            Alert Heatmap
          </button>
          <button 
            className={`toggle-btn ${viewMode === 'historical' ? 'active' : ''}`}
            onClick={() => setViewMode('historical')}
          >
            24h History
          </button>
        </div>
      </div>

      <div className="map-container-wrapper">
        <MapContainer 
          center={[15.8281, 78.0373]} // Default center based on North Sector
          zoom={11} 
          scrollWheelZoom={true}
          className="leaflet-tactical-map"
          zoomControl={false}
        >
          {/* CartoDB Dark Matter Tiles */}
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          />

          {/* Render Drones in Live or Historical modes */}
          {(viewMode === 'live' || viewMode === 'historical') && alerts.map(alert => (
            <Marker 
              key={`drone-${alert.id}`} 
              position={[alert.latitude, alert.longitude]}
              icon={createDroneIcon(`D${alert.id}`)}
            >
              <Tooltip direction="top" offset={[0, -10]} opacity={1}>
                <div className="map-tooltip">
                  <strong>{alert.name}</strong><br/>
                  Speed: {alert.speed} km/h<br/>
                  Alt: {alert.altitude} m
                </div>
              </Tooltip>
            </Marker>
          ))}

          {/* Render Heatmap Hotspots in Heatmap or Historical modes */}
          {(viewMode === 'heatmap' || viewMode === 'historical') && hotspots.map((spot, idx) => {
            const color = getHotspotColor(spot.highestSeverity);
            const isSelected = selectedRegion === spot.region;
            
            return (
              <CircleMarker
                key={`spot-${idx}`}
                center={[spot.lat, spot.lng]}
                pathOptions={{
                  color: color,
                  fillColor: color,
                  fillOpacity: isSelected ? 0.6 : 0.3,
                  weight: isSelected ? 3 : 1,
                  className: 'animated-pulse-circle'
                }}
                radius={getHotspotRadius(spot.totalAlerts)}
                eventHandlers={{
                  click: () => onRegionClick(isSelected ? null : spot.region)
                }}
              >
                <Tooltip direction="center" opacity={1} permanent={false}>
                  <div className="hotspot-tooltip">
                    <h4>{spot.region}</h4>
                    <div className="hs-stat"><span>Total Alerts:</span> <strong>{spot.totalAlerts}</strong></div>
                    <div className="hs-stat"><span>Critical:</span> <strong className="text-red">{spot.criticalAlerts}</strong></div>
                    <div className="hs-stat"><span>Last Detect:</span> <strong>{spot.lastDetected}</strong></div>
                    <div className="hs-instruction">Click to filter table</div>
                  </div>
                </Tooltip>
              </CircleMarker>
            );
          })}
        </MapContainer>
        
        {/* Overlay scanning line for visual effect */}
        <div className="map-scanline"></div>
      </div>
    </div>
  );
};

export default OperationalZoneMap;
