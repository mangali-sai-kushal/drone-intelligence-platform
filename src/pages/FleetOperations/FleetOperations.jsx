import React, { useState, useEffect, useMemo } from "react";
import { Plus, Download, Upload, X } from "lucide-react";
import FleetStats from "../../components/FleetStats/FleetStats";
import DroneTable from "../../components/DroneTable/DroneTable";
import FleetChart from "../../components/FleetChart/FleetChart";
import FleetMap from "../../components/FleetMap/FleetMap";
import FleetFilterPanel from "../../components/FleetFilterPanel/FleetFilterPanel";
import DroneModel from "../../components/DroneModel/DroneModel";
import MaintenanceTimeline from "../../components/MaintenanceTimeLine/MaintenanceTimeLine";
import { drones as initialDrones } from "../../data/fleetData.js";
import "./FleetOperations.css";

export default function FleetOperations() {
  const [fleet, setFleet] = useState(initialDrones);
  const [selectedDrone, setSelectedDrone] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
  
  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newDrone, setNewDrone] = useState({
    id: "",
    name: "",
    model: "Scout Wing Pro",
    pilot: "",
    mission: "",
    status: "ACTIVE",
    battery: 100,
    signal: -40,
    gps: "15.8281, 78.0373",
    latitude: 15.8281,
    longitude: 78.0373,
    flightHours: 0,
    payload: ""
  });

  const [filters, setFilters] = useState({
    status: "ALL",
    model: "ALL",
    pilot: "ALL",
    mission: "ALL",
    battery: "ALL"
  });

  // Time Ticker
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Keep theme synchronized with global events
  useEffect(() => {
    const handleThemeChange = (e) => {
      setTheme(e.detail);
    };
    window.addEventListener("themeChanged", handleThemeChange);
    return () => {
      window.removeEventListener("themeChanged", handleThemeChange);
    };
  }, []);

  // Filtered Drones memo
  const filteredDrones = useMemo(() => {
    return fleet.filter((drone) => {
      // Search Query filter
      const matchesSearch = 
        drone.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        drone.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        drone.pilot.toLowerCase().includes(searchQuery.toLowerCase()) ||
        drone.model.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      // Status filter
      if (filters.status !== "ALL" && drone.status.toUpperCase() !== filters.status) {
        return false;
      }

      // Model filter
      if (filters.model !== "ALL" && drone.model !== filters.model) {
        return false;
      }

      // Pilot filter
      if (filters.pilot !== "ALL" && drone.pilot !== filters.pilot) {
        return false;
      }

      // Mission filter
      if (filters.mission !== "ALL" && drone.mission !== filters.mission) {
        return false;
      }

      // Battery level filter
      if (filters.battery !== "ALL") {
        if (filters.battery === "LOW" && drone.battery >= 20) return false;
        if (filters.battery === "MEDIUM" && (drone.battery < 20 || drone.battery > 50)) return false;
        if (filters.battery === "HIGH" && drone.battery <= 50) return false;
      }

      return true;
    });
  }, [fleet, searchQuery, filters]);

  // Export Data to CSV
  const handleExportData = () => {
    const headers = [
      "Drone ID",
      "Name",
      "Model",
      "Pilot",
      "Status",
      "Battery (%)",
      "Signal (dBm)",
      "GPS Location",
      "Flight Hours",
      "Current Mission"
    ];

    const rows = filteredDrones.map((drone) => [
      drone.id,
      drone.name,
      drone.model,
      drone.pilot,
      drone.status,
      drone.battery,
      drone.signal,
      drone.gps,
      drone.flightHours,
      drone.mission
    ]);

    const csvContent = 
      "data:text/csv;charset=utf-8," + 
      [headers.join(","), ...rows.map(e => e.map(val => `"${val}"`).join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `scout_fleet_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Import Fleet Trigger (Mock file upload)
  const handleImportFleet = () => {
    // Adding mock imported drones to the fleet dynamically
    const mockImport = [
      {
        id: "DRONE-008",
        name: "Scout-Gamma-02",
        model: "Eco Patrol Quad",
        pilot: "David Chen",
        mission: "Coastal Wildlife Count",
        status: "ACTIVE",
        battery: 81,
        signal: -49,
        gps: "15.8290, 78.0290",
        latitude: 15.8290,
        longitude: 78.0290,
        lastSeen: "Just Now",
        flightHours: 12.5,
        image: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=600&q=80",
        specifications: {
          weight: "2.8 kg",
          batteryType: "LiPo 4S 16000mAh",
          maxFlightTime: "35 mins",
          maxSpeed: "60 km/h",
          payload: "Multispectral Quad-Sensor"
        },
        telemetry: { altitude: 80, speed: 28, heading: 45, pitch: 1.0, roll: 0.5 },
        batteryHealth: { healthPercent: 100, temperature: "28°C", cycles: 3, voltage: "16.8 V" },
        sensorStatus: { gimbal: "NORMAL", gps: "EXCELLENT", compass: "NORMAL", imu: "NORMAL" },
        firmware: "v3.2.1",
        recentAlerts: [],
        flightHistory: [],
        maintenanceSchedule: { nextService: "10-Aug-2026", type: "Standard Initial Maintenance" }
      },
      {
        id: "DRONE-009",
        name: "Scout-Beta-03",
        model: "Survey Hawk Lidar",
        pilot: "Elena Rostova",
        mission: "Mineral Mapping Zone D",
        status: "ACTIVE",
        battery: 67,
        signal: -54,
        gps: "15.8350, 78.0460",
        latitude: 15.8350,
        longitude: 78.0460,
        lastSeen: "1 min ago",
        flightHours: 89.2,
        image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=600&q=80",
        specifications: {
          weight: "6.8 kg",
          batteryType: "Solid State 8S 32000mAh",
          maxFlightTime: "55 mins",
          maxSpeed: "50 km/h",
          payload: "Riegl Mini-VUX LiDAR"
        },
        telemetry: { altitude: 110, speed: 30, heading: 220, pitch: -0.5, roll: 1.2 },
        batteryHealth: { healthPercent: 98, temperature: "32°C", cycles: 12, voltage: "29.4 V" },
        sensorStatus: { gimbal: "NORMAL", gps: "EXCELLENT", compass: "NORMAL", imu: "NORMAL" },
        firmware: "v3.2.1",
        recentAlerts: [],
        flightHistory: [],
        maintenanceSchedule: { nextService: "05-Aug-2026", type: "LiDAR Precision Adjustment" }
      }
    ];

    // Filter duplicates
    const fleetIds = fleet.map(d => d.id);
    const newItems = mockImport.filter(d => !fleetIds.includes(d.id));
    if (newItems.length > 0) {
      setFleet(prev => [...prev, ...newItems]);
      alert(`Import Successful! Added ${newItems.length} new drones to your fleet.`);
    } else {
      alert("Fleet data is already up to date.");
    }
  };

  // Add Drone Action
  const handleAddDrone = (e) => {
    e.preventDefault();
    if (!newDrone.id || !newDrone.name || !newDrone.pilot) {
      alert("Please fill in all the required fields.");
      return;
    }

    const coordinates = newDrone.gps.split(",").map(c => parseFloat(c.trim()));
    const lat = coordinates[0] || 15.8281;
    const lng = coordinates[1] || 78.0373;

    const addedDrone = {
      ...newDrone,
      latitude: lat,
      longitude: lng,
      lastSeen: "Just Now",
      image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
      specifications: {
        weight: "4.0 kg",
        batteryType: "LiPo 6S 22000mAh",
        maxFlightTime: "45 mins",
        maxSpeed: "65 km/h",
        payload: newDrone.payload || "Standard Camera Gimbal"
      },
      telemetry: {
        altitude: newDrone.status === "ACTIVE" ? 100 : 0,
        speed: newDrone.status === "ACTIVE" ? 40 : 0,
        heading: 90,
        pitch: 0,
        roll: 0
      },
      batteryHealth: {
        healthPercent: 100,
        temperature: "25°C",
        cycles: 1,
        voltage: "22.8 V"
      },
      sensorStatus: {
        gimbal: "NORMAL",
        gps: "NORMAL",
        compass: "NORMAL",
        imu: "NORMAL"
      },
      firmware: "v3.2.1",
      recentAlerts: [],
      flightHistory: [],
      maintenanceSchedule: {
        nextService: "30-Aug-2026",
        type: "Routine Propeller Inspection"
      }
    };

    setFleet(prev => [addedDrone, ...prev]);
    setIsAddModalOpen(false);
    // Reset form
    setNewDrone({
      id: "",
      name: "",
      model: "Scout Wing Pro",
      pilot: "",
      mission: "",
      status: "ACTIVE",
      battery: 100,
      signal: -40,
      gps: "15.8281, 78.0373",
      latitude: 15.8281,
      longitude: 78.0373,
      flightHours: 0,
      payload: ""
    });
  };

  return (
    <div className={`fleet-operations-page theme-${theme}`}>
      {/* Background Video aligned with Alerts page visual style */}
      <video autoPlay loop muted playsInline className="background-video">
        <source src="https://cdn.pixabay.com/video/2021/08/24/86145-592659341_large.mp4" type="video/mp4" />
      </video>

      <div className="fleet-content-overlay">
        {/* Command Center Styled Header */}
        <header className="command-center-header">
          <div className="header-left">
            <div className="title-wrapper">
              <h1 className="tech-title">Fleet Operations</h1>
              <span className="tech-subtitle">Airspace & Assets Control</span>
            </div>
            <p className="system-status">
              <span className="status-indicator"></span>
              Telemetry Uplink Active • Last Updated: {currentTime}
            </p>
          </div>
          
          <div className="header-right">
            <div className="header-buttons">
              <button className="btn btn-secondary btn-import" onClick={handleImportFleet}>
                <Upload size={16} /> Import Fleet
              </button>
              <button className="btn btn-secondary btn-export" onClick={handleExportData}>
                <Download size={16} /> Export Data
              </button>
              <button className="btn btn-primary btn-add" onClick={() => setIsAddModalOpen(true)}>
                <Plus size={16} /> Add Drone
              </button>
            </div>
          </div>
        </header>

        {/* KPI Stats Cards */}
        <section className="stats-section">
          <FleetStats drones={fleet} theme={theme} />
        </section>

        {/* Main Core Grid (Map & Chart) */}
        <section className="map-chart-grid-layout">
          <div className="grid-left-map">
            <FleetMap 
              drones={filteredDrones} 
              selectedDrone={selectedDrone} 
              onSelectDrone={setSelectedDrone} 
              theme={theme}
            />
          </div>
          <div className="grid-right-chart">
            <FleetChart drones={filteredDrones} theme={theme} />
          </div>
        </section>

        {/* Filter and Table Section */}
        <section className="data-table-section">
          <FleetFilterPanel
            drones={fleet}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            filters={filters}
            setFilters={setFilters}
            theme={theme}
          />
          <DroneTable
            drones={filteredDrones}
            onView={setSelectedDrone}
            selectedDrone={selectedDrone}
            theme={theme}
          />
        </section>

        {/* Maintenance Schedule Timeline Section */}
        <section className="maintenance-section-layout">
          <MaintenanceTimeline theme={theme} />
        </section>
      </div>

      {/* Details Side Drawer */}
      <DroneModel
        drone={selectedDrone}
        closeModal={() => setSelectedDrone(null)}
        theme={theme}
      />

      {/* Add Drone Modal Dialog */}
      {isAddModalOpen && (
        <div className="modal-overlay add-drone-overlay" onClick={() => setIsAddModalOpen(false)}>
          <div className="modal-box add-drone-box theme-dark" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Register New Fleet Aircraft</h3>
              <button className="close-btn" onClick={() => setIsAddModalOpen(false)}>
                <X size={18} />
              </button>
            </div>
            
            <form onSubmit={handleAddDrone} className="add-drone-form">
              <div className="form-grid">
                <div className="form-group">
                  <label>Drone ID *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. DRONE-008"
                    value={newDrone.id}
                    onChange={(e) => setNewDrone(prev => ({ ...prev, id: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label>Drone Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Scout-Beta-03"
                    value={newDrone.name}
                    onChange={(e) => setNewDrone(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label>Drone Model *</label>
                  <select
                    value={newDrone.model}
                    onChange={(e) => setNewDrone(prev => ({ ...prev, model: e.target.value }))}
                  >
                    <option value="Scout Wing Pro">Scout Wing Pro</option>
                    <option value="Survey Hawk Lidar">Survey Hawk Lidar</option>
                    <option value="Eco Patrol Quad">Eco Patrol Quad</option>
                    <option value="Heavy Lift Octa">Heavy Lift Octa</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Assigned Pilot *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. David Chen"
                    value={newDrone.pilot}
                    onChange={(e) => setNewDrone(prev => ({ ...prev, pilot: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label>Current Status</label>
                  <select
                    value={newDrone.status}
                    onChange={(e) => setNewDrone(prev => ({ ...prev, status: e.target.value }))}
                  >
                    <option value="ACTIVE">Active (Airborne)</option>
                    <option value="IDLE">Idle (Standby)</option>
                    <option value="MAINTENANCE">Maintenance</option>
                    <option value="OFFLINE">Offline</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>GPS Coordinates *</label>
                  <input
                    type="text"
                    required
                    placeholder="15.8281, 78.0373"
                    value={newDrone.gps}
                    onChange={(e) => setNewDrone(prev => ({ ...prev, gps: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label>Payload Sensor</label>
                  <input
                    type="text"
                    placeholder="e.g. Riegl LiDAR"
                    value={newDrone.payload}
                    onChange={(e) => setNewDrone(prev => ({ ...prev, payload: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label>Flight Hours</label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="0.0"
                    value={newDrone.flightHours}
                    onChange={(e) => setNewDrone(prev => ({ ...prev, flightHours: parseFloat(e.target.value) || 0 }))}
                  />
                </div>
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setIsAddModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Register Aircraft
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}