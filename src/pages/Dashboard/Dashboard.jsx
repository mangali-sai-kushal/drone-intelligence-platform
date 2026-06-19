import React, { useState, useRef } from "react";
import "./Dashboard.css";

const detectionData = {
  mining: {
    key: "mining",
    title: "Mining Command Map",
    image: "https://asteria.co.in/public/assets/img/indus/Header-Banner.jpg",
    confidence: "98%",
    drone: "MineScout Alpha",
    timestamp: "09-Jun-2026 11:30 AM",
    description: "Unauthorized excavation activity detected in Zone A pit walls.",
    mapUrl: "https://asteria.co.in/public/assets/img/indus/Header-Banner.jpg"
  },
  tailings: {
    key: "tailings",
    title: "Tailings Dam Check Map",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlYqctI2Ek9zlkHupDMczanOj0c0FhElY9-nLGOqErFxHvFM6A1yz662Y&s=10",
    confidence: "95%",
    drone: "EagleEye Beta",
    timestamp: "09-Jun-2026 11:35 AM",
    description: "Structural micro-cracking identified near tailings dam concrete wall sections.",
    mapUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlYqctI2Ek9zlkHupDMczanOj0c0FhElY9-nLGOqErFxHvFM6A1yz662Y&s=10"
  },
  ppe: {
    key: "ppe",
    title: "PPE Violation Map",
    image: "https://www.opticvyu.com/newimages/ppe/ppe11.jpg",
    confidence: "96%",
    drone: "EagleEye Beta",
    timestamp: "09-Jun-2026 11:40 AM",
    description: "Refinery deck operative flagged missing high-vis vest and safety helmet.",
    mapUrl: "https://www.opticvyu.com/newimages/ppe/ppe11.jpg"
  },
  vehicle: {
    key: "vehicle",
    title: "Unauthorized Vehicle Map",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQujZASGlMsP2GMujM5d3Lu44eM3wG-M2fvGWs3vy1Po9A_Jqw17q0Dly8&s=10",
    confidence: "93%",
    drone: "Survey Hawk",
    timestamp: "09-Jun-2026 11:45 AM",
    description: "Unregistered heavy hauler crossed internal perimeter blast check-points.",
    mapUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQujZASGlMsP2GMujM5d3Lu44eM3wG-M2fvGWs3vy1Po9A_Jqw17q0Dly8&s=10"
  },
  slope: {
    key: "slope",
    title: "Slope Instability Map",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9kuqdsmJ9Eoq43-0up9dF-VnRq5K_fkbp8rYVz7FqZM-Xw-ZW-aH-Gu4&s=10",
    confidence: "97%",
    drone: "MineScout Alpha",
    timestamp: "09-Jun-2026 11:50 AM",
    description: "Sub-surface earth displacements registered on North-Western structural benches.",
    mapUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9kuqdsmJ9Eoq43-0up9dF-VnRq5K_fkbp8rYVz7FqZM-Xw-ZW-aH-Gu4&s=10"
  },
  wildlife: {
    key: "wildlife",
    title: "Wildlife Encroachment Map",
    image: "https://framerusercontent.com/images/ogVRpHYDQc6aSQ9DeIuH34ijPC0.jpg",
    confidence: "94%",
    drone: "EcoPatrol Delta",
    timestamp: "09-Jun-2026 11:52 AM",
    description: "Large mammalian fauna detected near blast fence boundaries. Halting scheduled detonations.",
    mapUrl: "https://framerusercontent.com/images/ogVRpHYDQc6aSQ9DeIuH34ijPC0.jpg"
  },
  highway: {
    key: "highway",
    title: "Indian Highway Logistics Map",
    image: "https://images.pexels.com/videos/12525572/401-traffic-12525572.jpeg", 
    confidence: "99%",
    drone: "StratoCruiser Sky",
    timestamp: "09-Jun-2026 11:53 AM",
    description: "Mineral freight convoy tracking active on national arterial corridor lanes.",
    mapUrl: "https://images.pexels.com/videos/12525572/401-traffic-12525572.jpeg" 
  },
  ecological: {
    key: "ecological",
    title: "Ecological Runoff Map",
    image: "https://asteria.co.in/public/assets/upload/blog/679b372f5e261_Drone-Based-Orthomosaic-Maps-Explained.jpg",
    confidence: "95%",
    drone: "EcoPatrol Delta",
    timestamp: "09-Jun-2026 11:55 AM",
    description: "Anomalous turbid run-off signature isolated within off-site catchments.",
    mapUrl: "https://asteria.co.in/public/assets/upload/blog/679b372f5e261_Drone-Based-Orthomosaic-Maps-Explained.jpg"
  },
  Agricultural: {
    key: "Agricultural",
    title: "Agricultural Land Use Map",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmDMXMHctWYCT6Xqob0UiP2u2kGnr6vzCCwXkZVyeJHl8qB5aVXptQ1iQ&s=10",
    confidence: "94%",
    drone: "EcoPatrol Delta",
    timestamp: "09-Jun-2026 11:57 AM",
    description: "Unusual vegetation patterns detected in agricultural zones near mining operations.",
    mapUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmDMXMHctWYCT6Xqob0UiP2u2kGnr6vzCCwXkZVyeJHl8qB5aVXptQ1iQ&s=10"
  }
};

export default function Dashboard() {
  const drones = [
    { id: 1, name: "Drone 1", status: "Connected", battery: 85, altitude: 120, speed: 15, location: "Pit Sector Alpha", x: "20%", y: "25%" },
    { id: 2, name: "Drone 2", status: "Connected", battery: 76, altitude: 110, speed: 14, location: "Tailings Dam Rim", x: "55%", y: "30%" },
    { id: 3, name: "Drone 3", status: "Connected", battery: 92, altitude: 140, speed: 18, location: "Logistics Highway Interchange", x: "78%", y: "65%" },
    { id: 4, name: "Drone 4", status: "Connected", battery: 68, altitude: 100, speed: 13, location: "Wildlife Buffer Zone", x: "32%", y: "55%" },
    { id: 5, name: "Drone 5", status: "Connected", battery: 81, altitude: 135, speed: 16, location: "Catchment Runoff Basin", x: "48%", y: "18%" },
  ];

  const [selectedDrone, setSelectedDrone] = useState(drones[0]);
  const [activeMap, setActiveMap] = useState("mining");
  const [zoomLevel, setZoomLevel] = useState(1); // Zoom State Configuration
  
  const aiCenterRef = useRef(null);
  const telemetryRef = useRef(null);
  
  const currentMainMap = detectionData[activeMap];
  const sideMaps = Object.values(detectionData).filter(map => map.key !== activeMap);

  const handleDroneSelection = (drone) => {
    setSelectedDrone(drone);
    telemetryRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Zoom Trigger Operations
  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(prev + 0.25, 2.5));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(prev - 0.25, 1));
  };

  const handleZoomReset = () => {
    setZoomLevel(1);
  };

  return (
    <div className="dashboard">

      {/* Header Panel */}
      <div className="header">
        <div>
          <h1>MineGuard AI</h1>
          <p>Integrated Mining, Logistics & Ecological Drone Command Center</p>
        </div>
        <div className="status-indicators">
          <span>🟢 HQ Uplink Live</span>
          <span>📡 GIS Layers Calibrated</span>
          <span>🛸 5/5 Air-Nodes Airborne</span>
        </div>
      </div>

      {/* KPI Matrix Deck */}
      <div className="kpi-grid">
        <button className="kpi-card" onClick={() => setActiveMap("mining")}>
          <h3>🛸 Monitored Air-Fleet</h3>
          <h2>5</h2>
        </button>
        <button className="kpi-card">
          <h3>🟢 Telemetry Uplink</h3>
          <h2>5</h2>
        </button>
        <button className="kpi-card alert-kpi-highlight" onClick={() => aiCenterRef.current?.scrollIntoView({ behavior: "smooth" })}>
          <h3>⚠️ Spatial Alerts</h3>
          <h2>8</h2>
          <span className="kpi-link-label">DISPATCH INCIDENT LOGS</span>
        </button>
        <button className="kpi-card">
          <h3>🌱 Eco Score</h3>
          <h2>94%</h2>
        </button>
      </div>

      {/* Split Workspace Viewport */}
      <div className="map-split-workspace">
        
        {/* Large Main Canvas */}
        <div className="workspace-map-card main-focal-view">
          <div className="map-title-bar">
            <h2>{currentMainMap.title} <span className="live-tag">🟢 ACTIVE COMMAND STREAM</span></h2>
          </div>
          <div className="map-canvas-container">
            {/* Interactive Inner Scaling Canvas Wrapper */}
            <div 
              className="map-zoom-wrapper" 
              style={{ transform: `scale(${zoomLevel})` }}
            >
              <img src={currentMainMap.mapUrl} alt={currentMainMap.title} className="gis-raster-layer" />
              
              {/* Contextual GIS Boundary Markers */}
              {activeMap === "mining" && (
                <>
                  <div className="zone safe-zone">Processing Area</div>
                  <div className="zone danger-zone">Illegal Mining Zone</div>
                  <div className="zone warning-zone">Tailings Risk</div>
                </>
              )}
              {activeMap === "wildlife" && <div className="zone eco-alert-zone">🐾 Wildlife Corridor Warning Area</div>}
              {activeMap === "highway" && <div className="zone logistics-zone">🛣️ NH Transport Route Tracked</div>}
              {activeMap === "ecological" && <div className="zone safe-zone">💧 Water Ingress Quality Target</div>}
            </div>

            <div className="hud-radar-sweep"></div>

            {/* Tactical Zoom Controls Overlays */}
            <div className="map-zoom-controls">
              <button onClick={handleZoomIn} title="Zoom In" className="zoom-btn">+</button>
              <button onClick={handleZoomOut} title="Zoom Out" className="zoom-btn">−</button>
              {zoomLevel > 1 && (
                <button onClick={handleZoomReset} title="Reset Zoom" className="zoom-btn reset-btn">⟲</button>
              )}
              <span className="zoom-indicator">{Math.round(zoomLevel * 100)}%</span>
            </div>
          </div>
        </div>

        {/* Multi-Stack Adaptive Sidebar displaying alternative maps */}
        <div className="side-maps-stack">
          <h3>Tactical Matrix Feeds ({sideMaps.length} Channels)</h3>
          <div className="side-stack-grid">
            {sideMaps.map((map) => (
              <div key={map.key} className="sidebar-map-card" onClick={() => { setActiveMap(map.key); handleZoomReset(); }}>
                <div className="sidebar-map-preview">
                  <img src={map.mapUrl} alt={map.title} />
                  <div className="sidebar-map-overlay"><span>🔍 Switch Main Focus</span></div>
                </div>
                <h4>{map.title}</h4>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Drone Fleet Matrix */}
      <div className="section">
        <h2>Drone Fleet Control Matrix</h2>
        <div className="fleet-grid">
          {drones.map((drone) => (
            <button
              key={drone.id}
              className={`fleet-card ${selectedDrone.id === drone.id ? "selected-fleet-card" : ""}`}
              onClick={() => handleDroneSelection(drone)}
            >
              <div className="fleet-card-header">
                <h3>{drone.name}</h3>
                <span className="status-dot online"></span>
              </div>
              <p>🟢 Transmitting Realtime</p>
              <p>Power Cells: {drone.battery}%</p>
              <small>Sector Index: {drone.location}</small>
            </button>
          ))}
        </div>
      </div>

      {/* Live System Telemetry */}
      <div className="selected-drone" ref={telemetryRef}>
        <div className="telemetry-header-block">
          <h2>Sensor Telemetry Core Engine — {selectedDrone.name}</h2>
          <span className="matrix-badge badge-active">{selectedDrone.status}</span>
        </div>
        <div className="telemetry-grid">
          <div className="telemetry-card">
            <span className="card-lbl">RF Network State</span>
            <strong style={{ color: "#22c55e" }}>{selectedDrone.status}</strong>
          </div>
          <div className="telemetry-card">
            <span className="card-lbl">Internal Cell Charge</span>
            <strong>{selectedDrone.battery}%</strong>
          </div>
          <div className="telemetry-card">
            <span className="card-lbl">Flight Altitude (AGL)</span>
            <strong>{selectedDrone.altitude}m</strong>
          </div>
          <div className="telemetry-card">
            <span className="card-lbl">Ground Tracking Speed</span>
            <strong>{selectedDrone.speed} km/h</strong>
          </div>
          <div className="telemetry-card">
            <span className="card-lbl">GIS Spatial Coordinate</span>
            <strong>{selectedDrone.location}</strong>
          </div>
        </div>
      </div>

      {/* AI Computer Vision Analysis Incident Center */}
      <div className="alerts-section" ref={aiCenterRef}>
        <h2>AI Intelligence Incident Hub</h2>
        <div className="alert-buttons">
          {Object.values(detectionData).map((item) => (
            <button 
              key={item.key}
              className={`alert-btn ${activeMap === item.key ? "tab-active" : ""}`} 
              onClick={() => { setActiveMap(item.key); handleZoomReset(); }}
            >
              ⚠️ {item.title.replace(" Map", "")}
            </button>
          ))}
        </div>

        <div className="alert-viewer">
          <div className="alert-viewer-grid">
            <div className="panel-media">
              <h3>Targeted AI Vision Feed Overlay</h3>
              <img src={detectionData[activeMap].image} alt={detectionData[activeMap].title} />
            </div>
            <div className="panel-metadata">
              <h3>Automated Incident Analytics</h3>
              <div className="details">
                <p><strong>Vector Segment:</strong> {detectionData[activeMap].title}</p>
                <p><strong>Inference Engine Confidence:</strong> <span className="badge-alert-tag">{detectionData[activeMap].confidence}</span></p>
                <p><strong>Reporting Air Node:</strong> {detectionData[activeMap].drone}</p>
                <p><strong>Capture Epoch:</strong> {detectionData[activeMap].timestamp}</p>
                <p><strong>Telemetry Analysis Statement:</strong> {detectionData[activeMap].description}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Environmental Sensors Metrics Deck */}
      <div className="environment-grid">
        <div className="env-card">Atmospheric Core <h3>Good</h3></div>
        <div className="env-card">Particulate Density <h3>Normal</h3></div>
        <div className="env-card">Hydro-chemical Runoff <h3>Safe</h3></div>
        <div className="env-card">Ambient Thermal <h3>31°C</h3></div>
      </div>

    </div>
  );
}