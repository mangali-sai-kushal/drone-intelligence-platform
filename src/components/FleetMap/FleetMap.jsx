import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./FleetMap.css";

// Helper component to handle center changes programmatically
function MapRecenter({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, map.getZoom());
    }
  }, [center, map]);
  return null;
}

const getStatusColor = (status) => {
  switch (status.toUpperCase()) {
    case "ACTIVE":
      return "#22C55E"; // Green
    case "IDLE":
      return "#3B82F6"; // Blue
    case "MAINTENANCE":
      return "#F97316"; // Orange
    case "OFFLINE":
    default:
      return "#9CA3AF"; // Gray
  }
};

const createStatusDroneIcon = (drone) => {
  const color = getStatusColor(drone.status);
  const initials = drone.name.split("-").pop() || "U";
  return L.divIcon({
    className: "fleet-map-drone-icon",
    html: `
      <div class="drone-marker-container" style="--marker-color: ${color}">
        <div class="pulse-ring"></div>
        <div class="marker-core">
          <span class="icon">🚁</span>
          <span class="label">${initials}</span>
        </div>
      </div>
    `,
    iconSize: [44, 44],
    iconAnchor: [22, 22],
    popupAnchor: [0, -22]
  });
};

export default function FleetMap({ drones, selectedDrone, onSelectDrone, theme = "dark" }) {
  // Default center if no drone is selected is the average coordinate or center of North Sector
  const defaultCenter = [15.8281, 78.0373];
  const mapCenter = selectedDrone 
    ? [selectedDrone.latitude, selectedDrone.longitude] 
    : defaultCenter;

  const tileLayerUrl = theme === "light"
    ? "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
    : "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png";

  return (
    <div className={`fleet-map-card glass-panel theme-${theme}`}>
      <div className="map-header">
        <h3 className="panel-title">
          <span>🗺️</span> Active Airspace Operations
        </h3>
        {selectedDrone && (
          <span className="active-focus-tag">
            Focus: {selectedDrone.name}
          </span>
        )}
      </div>

      <div className="map-wrapper">
        <MapContainer
          center={mapCenter}
          zoom={12}
          scrollWheelZoom={true}
          className="fleet-leaflet-map"
          zoomControl={true}
        >
          <TileLayer
            key={theme} // Re-mounts layer when theme changes to reload tiles instantly
            url={tileLayerUrl}
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          />

          <MapRecenter center={selectedDrone ? [selectedDrone.latitude, selectedDrone.longitude] : null} />

          {drones.map((drone) => {
            if (drone.status === "OFFLINE" && !drone.latitude) return null;
            return (
              <Marker
                key={drone.id}
                position={[drone.latitude, drone.longitude]}
                icon={createStatusDroneIcon(drone)}
                eventHandlers={{
                  click: () => onSelectDrone(drone),
                }}
              >
                <Popup className="fleet-map-popup">
                  <div className="popup-content">
                    <h4>{drone.name}</h4>
                    <span className="drone-id">{drone.id}</span>
                    
                    <div className="popup-divider"></div>
                    
                    <div className="popup-grid">
                      <div className="popup-item">
                        <span className="lbl">Status</span>
                        <strong style={{ color: getStatusColor(drone.status) }}>
                          {drone.status}
                        </strong>
                      </div>
                      <div className="popup-item">
                        <span className="lbl">Battery</span>
                        <strong>{drone.battery}%</strong>
                      </div>
                      <div className="popup-item">
                        <span className="lbl">Alt (AGL)</span>
                        <strong>{drone.telemetry?.altitude || 0} m</strong>
                      </div>
                      <div className="popup-item">
                        <span className="lbl">Speed</span>
                        <strong>{drone.telemetry?.speed || 0} km/h</strong>
                      </div>
                    </div>

                    <button 
                      className="popup-inspect-btn"
                      onClick={() => onSelectDrone(drone)}
                    >
                      Inspect Telemetry →
                    </button>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
        <div className="map-radar-ring"></div>
      </div>
    </div>
  );
}
