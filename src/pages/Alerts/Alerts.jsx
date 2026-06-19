import React, { useState, useEffect } from 'react';
import './Alerts.css';
import { alerts } from '../../Data/alerts';
import SearchBar from '../../components/SearchBar/SearchBar';
import FilterPanel from '../../components/FilterPanel/FilterPanel';
import AlertList from '../../components/AlertList/AlertList';
import AlertDetailsDashboard from '../../components/AlertDetailsDashboard/AlertDetailsDashboard';
import StatCard from '../../components/StatCard/StatCard';
import AlertAnalytics from '../../components/AlertAnalytics/AlertAnalytics';
import ActivityFeed from '../../components/ActivityFeed/ActivityFeed';
import OperationalZoneMap from '../../components/OperationalZoneMap/OperationalZoneMap';

const Alerts = () => {
  const [selectedAlertId, setSelectedAlertId] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
  const [currentFilter, setCurrentFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleFilterChange = (filter) => {
    setCurrentFilter(filter);
  };

  // Calculate stats
  const totalAlerts = alerts.length;
  const criticalAlerts = alerts.filter(a => a.severity.toLowerCase() === 'critical').length;
  // Mocking active vs resolved for demo
  const activeAlerts = alerts.filter(a => ['critical', 'high', 'medium'].includes(a.severity.toLowerCase())).length;
  const resolvedAlerts = alerts.length - activeAlerts;

  const filteredAlerts = alerts.filter(alert => {
    // 0. Region Filter (from Map Hotspot clicks)
    if (selectedRegion && alert.region !== selectedRegion) return false;

    // 1. Text Search
    const query = searchQuery.toLowerCase();
    const matchesSearch = !query || 
      (alert.name && alert.name.toLowerCase().includes(query)) ||
      (alert.type && alert.type.toLowerCase().includes(query)) ||
      (alert.description && alert.description.toLowerCase().includes(query)) ||
      (alert.location && alert.location.toLowerCase().includes(query));
    
    if (!matchesSearch) return false;

    // 2. Chip Filter
    if (currentFilter === 'All') return true;
    
    if (['Critical', 'High', 'Medium', 'Low'].includes(currentFilter)) {
      return alert.severity && alert.severity.toLowerCase() === currentFilter.toLowerCase();
    }
    
    if (['Open', 'Resolved'].includes(currentFilter)) {
      const status = alert.status || 'open';
      return status.toLowerCase() === currentFilter.toLowerCase();
    }

    return true;
  });

  const selectedAlert = alerts.find(a => a.id === selectedAlertId) || null;

  return (
    <div className="alerts-page">
      <video autoPlay loop muted playsInline className="background-video">
        {/* Placeholder drone footage */}
        <source src="https://cdn.pixabay.com/video/2021/08/24/86145-592659341_large.mp4" type="video/mp4" />
      </video>
      <div className="alerts-content-overlay">
        <div className="command-center-header">
        <div className="header-left">
          <div className="title-wrapper">
            <h1 className="tech-title">Command Center</h1>
            <span className="tech-subtitle">Global Threat Intelligence</span>
          </div>
          <p className="system-status">
            <span className="status-indicator"></span>
            System Operational • Last Updated: {currentTime}
          </p>
        </div>
        <div className="header-right">
          <div className="active-drones">
            <span className="drone-icon">🚁</span>
            <div className="drone-info">
              <span className="drone-count">12</span>
              <span className="drone-label">Active Drones</span>
            </div>
          </div>
        </div>
      </div>

      <div className="stats-row">
        <StatCard title="Total Alerts" value={totalAlerts} icon="📊" type="total" />
        <StatCard title="Critical Alerts" value={criticalAlerts} icon="⚠️" type="critical" />
        <StatCard title="Active Alerts" value={activeAlerts} icon="🚨" type="active" />
        <StatCard title="Resolved Alerts" value={resolvedAlerts} icon="✅" type="resolved" />
      </div>

      <div className="workspace-container">
        <div className="main-workspace">
          <AlertAnalytics />
          
          <div className="alerts-controls-modern">
            <SearchBar onSearch={handleSearch} />
            <FilterPanel activeFilter={currentFilter} onFilterChange={handleFilterChange} />
          </div>

          <div className="alerts-list-section">
            <AlertList alerts={filteredAlerts} onAlertClick={(alert) => setSelectedAlertId(alert.id)} />
          </div>
        </div>

        <div className="side-workspace">
          <OperationalZoneMap 
            onRegionClick={setSelectedRegion} 
            selectedRegion={selectedRegion} 
          />
          <ActivityFeed />
        </div>
      </div>
      
        {/* Drawer */}
        <div className={`drawer-overlay ${selectedAlert ? 'open' : ''}`} onClick={() => setSelectedAlertId(null)}>
          <div className={`drawer-container ${selectedAlert ? 'open' : ''}`} onClick={e => e.stopPropagation()}>
            {selectedAlert && (
              <AlertDetailsDashboard alert={selectedAlert} onClose={() => setSelectedAlertId(null)} isDrawer={true} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Alerts;
