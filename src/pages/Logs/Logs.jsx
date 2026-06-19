import React, { useState, useEffect } from 'react';
import './Logs.css';
import { logsData, timelineEvents, systemHealthData, recentEventsData } from '../../Data/logs';
import StatCard from '../../components/StatCard/StatCard';
import LogsFilterPanel from '../../components/LogsFilterPanel/LogsFilterPanel';
import LogsTable from '../../components/LogsTable/LogsTable';
import ActivityTimeline from '../../components/ActivityTimeline/ActivityTimeline';
import SystemHealth from '../../components/SystemHealth/SystemHealth';
import EventTrendChart from '../../components/EventTrendChart/EventTrendChart';

const Logs = () => {
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="logs-page">
      <div className="logs-content-overlay">
        
        {/* Header Section */}
        <div className="logs-header">
          <div className="header-left">
            <div className="title-wrapper">
              <h1 className="tech-title">Tactical Event Log</h1>
              <span className="tech-subtitle">Global Event Intelligence Feed</span>
            </div>
            <p className="system-status">
              <span className="status-indicator"></span>
              System Operational • Last Updated: {currentTime}
            </p>
          </div>
          <div className="header-right actions-group">
            <button className="btn-secondary">⬇ Export Logs</button>
            <button className="btn-primary">📄 Download Report</button>
          </div>
        </div>

        {/* Layout Container */}
        <div className="logs-workspace">
          {/* Main Column */}
          <div className="logs-main-col">
            <div className="tactical-top-section">
              <div className="logs-stats-row">
                <StatCard title="TOTAL EVENTS" value="1,284" icon="📋" type="total" />
                <StatCard title="CRITICAL EVENTS" value="12" icon="🚨" type="critical" />
                <StatCard title="ACTIVE INCIDENTS" value="4" icon="⚠️" type="warning" />
                <StatCard title="DRONES ONLINE" value="11/12" icon="🚁" type="active" />
              </div>
              
              <EventTrendChart />
            </div>

            <LogsFilterPanel />
            <LogsTable data={logsData} />
          </div>

          {/* Side Column */}
          <div className="logs-side-col">
            <SystemHealth />
            <ActivityTimeline events={timelineEvents} />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Logs;
