import React from 'react';
import './AlertAnalytics.css';

const AlertAnalytics = () => {
  // Mock data for the 24h trend chart
  const trendData = [
    { time: '00:00', count: 2 },
    { time: '04:00', count: 5 },
    { time: '08:00', count: 12 },
    { time: '12:00', count: 8 },
    { time: '16:00', count: 15 },
    { time: '20:00', count: 7 },
  ];
  
  const maxCount = Math.max(...trendData.map(d => d.count));

  // Mock data for severity distribution
  const severityData = {
    critical: 15,
    high: 25,
    medium: 40,
    low: 20
  };

  return (
    <div className="alert-analytics-container">
      <div className="analytics-card trend-card">
        <h3>24h Alert Trend</h3>
        <div className="trend-chart">
          {trendData.map((data, index) => (
            <div key={index} className="trend-bar-wrapper">
              <div 
                className="trend-bar" 
                style={{ height: `${(data.count / maxCount) * 100}%` }}
              >
                <span className="tooltip">{data.count} alerts</span>
              </div>
              <span className="trend-label">{data.time}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="analytics-card dist-card">
        <h3>Severity Distribution</h3>
        <div className="severity-dist">
          <div className="dist-row">
            <span className="dist-label">Critical</span>
            <div className="dist-bar-bg">
              <div className="dist-bar bg-critical" style={{ width: `${severityData.critical}%` }}></div>
            </div>
            <span className="dist-val">{severityData.critical}%</span>
          </div>
          <div className="dist-row">
            <span className="dist-label">High</span>
            <div className="dist-bar-bg">
              <div className="dist-bar bg-high" style={{ width: `${severityData.high}%` }}></div>
            </div>
            <span className="dist-val">{severityData.high}%</span>
          </div>
          <div className="dist-row">
            <span className="dist-label">Medium</span>
            <div className="dist-bar-bg">
              <div className="dist-bar bg-medium" style={{ width: `${severityData.medium}%` }}></div>
            </div>
            <span className="dist-val">{severityData.medium}%</span>
          </div>
          <div className="dist-row">
            <span className="dist-label">Low</span>
            <div className="dist-bar-bg">
              <div className="dist-bar bg-low" style={{ width: `${severityData.low}%` }}></div>
            </div>
            <span className="dist-val">{severityData.low}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertAnalytics;
