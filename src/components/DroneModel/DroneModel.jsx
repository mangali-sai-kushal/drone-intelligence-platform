import React from "react";
import { X, Battery, Radio, MapPin, Compass, ShieldAlert, Cpu, Heart, Calendar } from "lucide-react";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./DroneModel.css";

// Helper for mini-map icon
const createMiniIcon = (color) => {
  return L.divIcon({
    className: "mini-drone-icon",
    html: `<div style="background-color: ${color}; width: 14px; height: 14px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 6px ${color}"></div>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7]
  });
};

const getStatusColor = (status) => {
  switch (status.toUpperCase()) {
    case "ACTIVE":
      return "#22C55E";
    case "IDLE":
      return "#3B82F6";
    case "MAINTENANCE":
      return "#F97316";
    case "OFFLINE":
    default:
      return "#9CA3AF";
  }
};

export default function DroneModel({ drone, closeModal, theme = "dark" }) {
  if (!drone) return null;

  const statusColor = getStatusColor(drone.status);
  const batteryAlert = drone.battery < 20;

  return (
    <div className={`drawer-overlay ${drone ? "open" : ""} theme-${theme}`} onClick={closeModal}>
      <div className="drawer-container" onClick={(e) => e.stopPropagation()}>
        
        {/* Drawer Header */}
        <div className="drawer-header">
          <div className="drawer-header-title">
            <h2>{drone.name}</h2>
            <span className="drone-id-badge">{drone.id}</span>
          </div>
          <div className="header-actions">
            <span className="status-badge-indicator" style={{ backgroundColor: statusColor }}>
              {drone.status}
            </span>
            <button className="close-drawer-btn" onClick={closeModal}>
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Drawer Body Scroll */}
        <div className="drawer-body">
          {/* Drone Image & Overlay */}
          <div className="drawer-image-section">
            <img src={drone.image} alt={drone.name} className="drone-drawer-img" />
            <div className="image-overlay">
              <span className="model-label">{drone.model}</span>
              <span className="firmware-label">FW: {drone.firmware}</span>
            </div>
          </div>

          {/* Quick Pilot & Mission Panel */}
          <div className="drawer-panel quick-info-panel">
            <div className="info-row">
              <div className="info-cell">
                <span className="label">Assigned Pilot</span>
                <strong>{drone.pilot}</strong>
              </div>
              <div className="info-cell">
                <span className="label">Current Mission</span>
                <strong>{drone.mission}</strong>
              </div>
            </div>
          </div>

          {/* Specifications Panel */}
          <div className="drawer-panel">
            <h3 className="panel-section-title"><Cpu size={14} /> Aircraft Specifications</h3>
            <div className="spec-grid">
              <div className="spec-item">
                <span className="lbl">MTOW Weight</span>
                <strong>{drone.specifications?.weight || "N/A"}</strong>
              </div>
              <div className="spec-item">
                <span className="lbl">Battery Chem</span>
                <strong>{drone.specifications?.batteryType || "N/A"}</strong>
              </div>
              <div className="spec-item">
                <span className="lbl">Max Endurance</span>
                <strong>{drone.specifications?.maxFlightTime || "N/A"}</strong>
              </div>
              <div className="spec-item">
                <span className="lbl">Cruising Speed</span>
                <strong>{drone.specifications?.maxSpeed || "N/A"}</strong>
              </div>
              <div className="spec-item full-width">
                <span className="lbl">Sensors / Payload</span>
                <strong>{drone.specifications?.payload || "N/A"}</strong>
              </div>
            </div>
          </div>

          {/* Live Telemetry Panel */}
          {drone.status !== "OFFLINE" && (
            <div className="drawer-panel">
              <h3 className="panel-section-title"><Radio size={14} /> Real-Time Telemetry</h3>
              <div className="telemetry-readout-grid">
                <div className="tel-metric">
                  <span className="lbl">Altitude</span>
                  <span className="val">{drone.telemetry?.altitude || 0} <span className="unit">m AGL</span></span>
                </div>
                <div className="tel-metric">
                  <span className="lbl">Speed</span>
                  <span className="val">{drone.telemetry?.speed || 0} <span className="unit">km/h</span></span>
                </div>
                <div className="tel-metric">
                  <span className="lbl">Heading</span>
                  <span className="val">{drone.telemetry?.heading || 0}° <Compass size={12} className="heading-icon" style={{ transform: `rotate(${drone.telemetry?.heading || 0}deg)` }} /></span>
                </div>
                <div className="tel-metric">
                  <span className="lbl">Pitch / Roll</span>
                  <span className="val">{drone.telemetry?.pitch || 0}° / {drone.telemetry?.roll || 0}°</span>
                </div>
              </div>
            </div>
          )}

          {/* Battery Health Panel */}
          <div className="drawer-panel">
            <h3 className="panel-section-title">
              <Battery size={14} /> Battery Diagnostics 
              {batteryAlert && <span className="battery-warning-pill">ALERT</span>}
            </h3>
            <div className="battery-health-grid">
              <div className="health-circle-wrapper">
                <div className="health-circle" style={{ borderColor: batteryAlert ? "#EF4444" : "#22C55E" }}>
                  <strong>{drone.battery}%</strong>
                  <span>Charge</span>
                </div>
              </div>
              <div className="battery-stats-list">
                <div className="b-stat">
                  <span>Cell Health:</span>
                  <strong>{drone.batteryHealth?.healthPercent}% SOH</strong>
                </div>
                <div className="b-stat">
                  <span>Temperature:</span>
                  <strong>{drone.batteryHealth?.temperature}</strong>
                </div>
                <div className="b-stat">
                  <span>Charge Cycles:</span>
                  <strong>{drone.batteryHealth?.cycles} cycles</strong>
                </div>
                <div className="b-stat">
                  <span>Voltage Level:</span>
                  <strong>{drone.batteryHealth?.voltage}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Sensor Diagnostics Status */}
          <div className="drawer-panel">
            <h3 className="panel-section-title"><Heart size={14} /> Sensor Core Integrity</h3>
            <div className="sensors-status-grid">
              {Object.entries(drone.sensorStatus || {}).map(([sensor, status]) => {
                const isError = status.includes("ERROR") || status.includes("DISCONNECTED") || status.includes("DEVIATION");
                const isOffline = status.includes("OFFLINE");
                let tagColor = "#22C55E"; // green
                if (isError) tagColor = "#EF4444"; // red
                else if (isOffline) tagColor = "#9CA3AF"; // gray

                return (
                  <div key={sensor} className="sensor-row">
                    <span className="sensor-name">{sensor.toUpperCase()}</span>
                    <span className="sensor-status-badge" style={{ color: tagColor, borderColor: tagColor }}>
                      {status}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Live Mini Location Map */}
          {drone.latitude && drone.longitude && (
            <div className="drawer-panel">
              <h3 className="panel-section-title"><MapPin size={14} /> Last Known GPS Fix</h3>
              <div className="drawer-map-container">
                <MapContainer
                  key={drone.id} // Re-renders map when different drone is selected
                  center={[drone.latitude, drone.longitude]}
                  zoom={14}
                  scrollWheelZoom={false}
                  zoomControl={false}
                  className="drawer-mini-leaflet-map"
                >
                  <TileLayer
                    url={theme === "light"
                      ? "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                      : "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                    }
                    attribution=""
                  />
                  <Marker position={[drone.latitude, drone.longitude]} icon={createMiniIcon(statusColor)} />
                </MapContainer>
                <div className="gps-overlay-coord">{drone.gps}</div>
              </div>
            </div>
          )}

          {/* Maintenance Section */}
          <div className="drawer-panel">
            <h3 className="panel-section-title"><Calendar size={14} /> Depot Schedule</h3>
            <div className="drawer-maintenance-card">
              <div className="m-date">📅 Next Service: <strong>{drone.maintenanceSchedule?.nextService}</strong></div>
              <p className="m-type">{drone.maintenanceSchedule?.type}</p>
            </div>
          </div>

          {/* Recent Alerts */}
          {drone.recentAlerts && drone.recentAlerts.length > 0 && (
            <div className="drawer-panel alerts-panel">
              <h3 className="panel-section-title"><ShieldAlert size={14} style={{ color: "#EF4444" }} /> Active Flight Alerts</h3>
              <div className="drawer-alerts-list">
                {drone.recentAlerts.map((alert) => (
                  <div key={alert.id} className={`d-alert-card ${alert.severity}`}>
                    <span className="alert-bullet">⚠️</span>
                    <div className="alert-content">
                      <p className="alert-text">{alert.message}</p>
                      <span className="alert-time">{alert.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Flight History Timeline */}
          <div className="drawer-panel">
            <h3 className="panel-section-title">🕒 Recent Mission Logs</h3>
            <div className="drawer-history-list">
              {drone.flightHistory?.map((flight, idx) => (
                <div key={idx} className="history-timeline-item">
                  <div className="hist-dot"></div>
                  <div className="hist-content">
                    <div className="hist-header">
                      <strong>{flight.mission}</strong>
                      <span>{flight.date}</span>
                    </div>
                    <p className="hist-meta">Pilot: {flight.pilot} • Air-time: {flight.duration}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}