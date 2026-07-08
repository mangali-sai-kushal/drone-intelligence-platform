import React from "react";
import { Battery, Wifi, MapPin, Eye, Clock, Shield } from "lucide-react";
import "./DroneTable.css";

const getStatusBadgeClass = (status) => {
  switch (status.toUpperCase()) {
    case "ACTIVE":
      return "badge-active";
    case "IDLE":
      return "badge-idle";
    case "MAINTENANCE":
      return "badge-maintenance";
    case "OFFLINE":
    default:
      return "badge-offline";
  }
};

const getBatteryColor = (level) => {
  if (level > 50) return "#22C55E"; // Green
  if (level > 20) return "#F59E0B"; // Orange
  return "#EF4444"; // Red
};

const getSignalStrengthLabel = (dbm) => {
  if (dbm === 0) return { label: "No Connection", color: "#EF4444", pct: 0 };
  if (dbm >= -50) return { label: "Excellent", color: "#22C55E", pct: 100 };
  if (dbm >= -70) return { label: "Good", color: "#3B82F6", pct: 75 };
  if (dbm >= -85) return { label: "Fair", color: "#F59E0B", pct: 45 };
  return { label: "Weak", color: "#EF4444", pct: 15 };
};

export default function DroneTable({ drones, onView, selectedDrone, theme = "dark" }) {
  return (
    <div className={`drone-table-wrapper theme-${theme}`}>
      <div className="table-header-info">
        <h3>Drone Fleet Status List</h3>
        <span className="count-badge">{drones.length} Drones Listed</span>
      </div>
      
      <div className="table-scroll-container">
        <table className="drone-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name & Model</th>
              <th>Pilot & Mission</th>
              <th>Status</th>
              <th>Battery</th>
              <th>Signal</th>
              <th>GPS Location</th>
              <th>Last Seen</th>
              <th>Flight Hours</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {drones.length === 0 ? (
              <tr>
                <td colSpan="10" className="empty-row">
                  No drones found matching the active filter criteria.
                </td>
              </tr>
            ) : (
              drones.map((drone) => {
                const signalInfo = getSignalStrengthLabel(drone.signal);
                const isSelected = selectedDrone && selectedDrone.id === drone.id;

                return (
                  <tr 
                    key={drone.id} 
                    className={`drone-row ${isSelected ? "selected-row" : ""}`}
                    onClick={() => onView(drone)}
                  >
                    {/* Drone ID */}
                    <td className="drone-id">{drone.id}</td>
                    
                    {/* Name & Model */}
                    <td>
                      <div className="name-model-cell">
                        <strong className="drone-name">{drone.name}</strong>
                        <span className="drone-model">{drone.model}</span>
                      </div>
                    </td>

                    {/* Pilot & Mission */}
                    <td>
                      <div className="pilot-mission-cell">
                        <span className="drone-pilot">👤 {drone.pilot}</span>
                        <span className="drone-mission">🎯 {drone.mission}</span>
                      </div>
                    </td>

                    {/* Status */}
                    <td>
                      <span className={`status-badge ${getStatusBadgeClass(drone.status)}`}>
                        {drone.status}
                      </span>
                    </td>

                    {/* Battery progress */}
                    <td>
                      <div className="battery-cell">
                        <div className="battery-bar-container">
                          <div 
                            className="battery-bar" 
                            style={{ 
                              width: `${drone.battery}%`,
                              backgroundColor: getBatteryColor(drone.battery)
                            }}
                          ></div>
                        </div>
                        <span className="battery-text">
                          <Battery size={12} className="inline-icon" /> {drone.battery}%
                        </span>
                      </div>
                    </td>

                    {/* Signal */}
                    <td>
                      <div className="signal-cell" title={`${drone.signal} dBm`}>
                        <div className="signal-bar-indicators">
                          {[1, 2, 3, 4].map((bar, idx) => (
                            <span 
                              key={idx} 
                              className="sig-bar" 
                              style={{
                                height: `${(idx + 1) * 3}px`,
                                backgroundColor: signalInfo.pct >= (idx + 1) * 25 ? signalInfo.color : "rgba(255,255,255,0.15)"
                              }}
                            ></span>
                          ))}
                        </div>
                        <span className="signal-text" style={{ color: signalInfo.color }}>
                          <Wifi size={12} className="inline-icon" /> {signalInfo.label}
                        </span>
                      </div>
                    </td>

                    {/* GPS */}
                    <td className="gps-cell">
                      <span className="coordinates-tag">
                        <MapPin size={10} /> {drone.gps}
                      </span>
                    </td>

                    {/* Last Seen */}
                    <td className="last-seen-cell">{drone.lastSeen}</td>

                    {/* Flight Hours */}
                    <td>
                      <div className="hours-cell">
                        <Clock size={12} /> {drone.flightHours}h
                      </div>
                    </td>

                    {/* Actions */}
                    <td onClick={(e) => e.stopPropagation()}>
                      <button 
                        className="btn-inspect"
                        onClick={() => onView(drone)}
                        title="Inspect Telemetry"
                      >
                        <Eye size={14} /> View
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}