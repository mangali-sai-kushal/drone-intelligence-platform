import React, { useState } from 'react';
import './LogsTable.css';

const LogsTable = ({ data }) => {
  const [expandedRows, setExpandedRows] = useState({});

  const toggleRow = (id) => {
    setExpandedRows(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const getSeverityBadge = (sev) => {
    const sevLower = sev.toLowerCase();
    let badgeClass = 'badge-info';
    if (sevLower === 'critical') badgeClass = 'badge-critical';
    if (sevLower === 'warning') badgeClass = 'badge-warning';
    if (sevLower === 'success') badgeClass = 'badge-success';
    
    return <span className={`log-badge ${badgeClass}`}>{sev}</span>;
  };

  return (
    <div className="glass-panel logs-table-container">
      <div className="table-header-controls">
        <h2 className="panel-title">System Event Logs</h2>
        <div className="table-pagination">
          <span className="page-info">Showing 1-8 of 1,284 events</span>
          <div className="page-controls">
            <button className="page-btn">◀</button>
            <button className="page-btn">▶</button>
          </div>
        </div>
      </div>
      
      <div className="table-wrapper">
        <table className="logs-table">
          <thead>
            <tr>
              <th style={{ width: '40px' }}></th>
              <th>Timestamp</th>
              <th>Severity</th>
              <th>Source</th>
              <th>Event Description</th>
              <th>Drone ID</th>
              <th>Operator</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {data.map((log) => (
              <React.Fragment key={log.id}>
                <tr 
                  className={`log-row ${expandedRows[log.id] ? 'expanded' : ''} ${log.severity.toLowerCase()}`}
                  onClick={() => toggleRow(log.id)}
                >
                  <td className="expand-cell">
                    <span className="expand-icon">{expandedRows[log.id] ? '▼' : '▶'}</span>
                  </td>
                  <td className="time-cell">{log.timestamp.replace('T', ' ')}</td>
                  <td>{getSeverityBadge(log.severity)}</td>
                  <td className="source-cell">{log.source}</td>
                  <td className="desc-cell">{log.description}</td>
                  <td className="drone-cell">{log.droneId}</td>
                  <td className="op-cell">{log.operator}</td>
                  <td className="status-cell">
                    <span className={`status-dot ${log.status.toLowerCase()}`}></span>
                    {log.status}
                  </td>
                </tr>
                {expandedRows[log.id] && (
                  <tr className="log-details-row">
                    <td colSpan="8">
                      <div className="log-details-content intelligence-panel">
                        <div className="intel-col">
                          <h4>EVENT DETAILS</h4>
                          <div className="intel-data">
                            <p><span>Event ID</span> #{log.id}</p>
                            <p><span>Source Module</span> {log.source}</p>
                            <p><span>Region</span> Sector Alpha</p>
                            <p><span>Drone ID</span> {log.droneId}</p>
                            <p><span>Operator</span> {log.operator}</p>
                          </div>
                        </div>
                        
                        <div className="intel-col">
                          <h4>TECHNICAL DATA</h4>
                          <div className="intel-data">
                            <p><span>Firmware</span> v4.2.1-beta</p>
                            <p><span>GPS Status</span> Locked (12 sats)</p>
                            <p><span>Encryption</span> AES-256 Active</p>
                            <p><span>Camera State</span> Tracking Mode</p>
                          </div>
                        </div>

                        <div className="intel-col ai-summary-col">
                          <h4>AI SUMMARY</h4>
                          <div className="intel-data">
                            <p className="ai-cause"><strong>Cause:</strong> {log.description}</p>
                            <p className="ai-prediction"><strong>Prediction:</strong> No immediate threat detected. Monitor closely.</p>
                            <div className="ai-confidence">
                              <div className="conf-header">
                                <span>Confidence</span>
                                <span className="conf-value highlight-yellow">96%</span>
                              </div>
                              <div className="confidence-meter">
                                <div className="confidence-bar" style={{width: '96%'}}></div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="intel-col actions-col">
                          <h4>QUICK ACTIONS</h4>
                          <div className="quick-actions-grid">
                            <button className="tactical-btn btn-investigate">
                              <span className="btn-icon">🔍</span> Investigate
                            </button>
                            <button className="tactical-btn btn-assign">
                              <span className="btn-icon">👤</span> Assign Operator
                            </button>
                            <button className="tactical-btn btn-escalate">
                              <span className="btn-icon">⚠️</span> Escalate
                            </button>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LogsTable;
