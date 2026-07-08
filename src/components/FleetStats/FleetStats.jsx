import React from "react";
import { Plane, Activity, CheckCircle, Settings, WifiOff, AlertTriangle } from "lucide-react";
import "./FleetStats.css";

export default function FleetStats({ drones, theme = "dark" }) {
  // Statistics Calculations
  const total = drones.length;
  const active = drones.filter((d) => d.status === "ACTIVE").length;
  const available = drones.filter((d) => d.status === "IDLE").length;
  const maintenance = drones.filter((d) => d.status === "MAINTENANCE").length;
  const offline = drones.filter((d) => d.status === "OFFLINE").length;
  const batteryAlerts = drones.filter((d) => d.battery < 20).length;

  const cards = [
    {
      title: "Total Drones",
      value: total,
      icon: <Plane size={22} />,
      class: "stat-total",
      label: "Fleet Capacity"
    },
    {
      title: "Active Missions",
      value: active,
      icon: <Activity size={22} />,
      class: "stat-active",
      label: "Airborne Nodes"
    },
    {
      title: "Available Drones",
      value: available,
      icon: <CheckCircle size={22} />,
      class: "stat-available",
      label: "Ready for Launch"
    },
    {
      title: "Maintenance",
      value: maintenance,
      icon: <Settings size={22} />,
      class: "stat-maintenance",
      label: "In Service Depot"
    },
    {
      title: "Offline Drones",
      value: offline,
      icon: <WifiOff size={22} />,
      class: "stat-offline",
      label: "No RF Uplink"
    },
    {
      title: "Battery Alerts",
      value: batteryAlerts,
      icon: <AlertTriangle size={22} />,
      class: `stat-battery ${batteryAlerts > 0 ? "critical-alert" : ""}`,
      label: "Charge < 20%"
    }
  ];

  return (
    <div className={`fleet-stats-grid theme-${theme}`}>
      {cards.map((card, index) => (
        <div key={index} className={`fleet-stat-card ${card.class}`}>
          <div className="card-top">
            <div className="stat-icon">{card.icon}</div>
            <span className="stat-title">{card.title}</span>
          </div>
          <div className="card-bottom">
            <h2 className="stat-value">{card.value}</h2>
            <span className="stat-desc">{card.label}</span>
          </div>
          <div className="card-hover-line"></div>
        </div>
      ))}
    </div>
  );
}