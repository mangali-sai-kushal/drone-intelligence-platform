import React from 'react';
import AlertCard from '../AlertCard/AlertCard';
import './AlertList.css';

const AlertList = ({ alerts, onAlertClick }) => {
  return (
    <div className="alert-list-container">
      <div className="alert-list-header">
        <div className="header-col">Drone ID</div>
        <div className="header-col">Type</div>
        <div className="header-col">Description</div>
        <div className="header-col">Location</div>
        <div className="header-col">Area</div>
        <div className="header-col">Severity</div>
        <div className="header-col">Time</div>
        <div className="header-col">Status</div>
        <div className="header-col">Confidence</div>
      </div>
      <div className="alert-list-body">
        {alerts.map(alert => (
          <AlertCard key={alert.id} alert={alert} onClick={onAlertClick} />
        ))}
      </div>
    </div>
  );
};

export default AlertList;
