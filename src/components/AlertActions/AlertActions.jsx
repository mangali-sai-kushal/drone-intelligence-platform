import React from 'react';
import './AlertActions.css';

const AlertActions = () => {
  return (
    <div className="alert-actions">
      <button className="action-btn">View Feed</button>
      <button className="action-btn">Assign Team</button>
      <button className="action-btn escalate">Escalate</button>
      <button className="action-btn resolve">Mark Resolved</button>
    </div>
  );
};

export default AlertActions;
