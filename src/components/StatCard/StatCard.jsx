import React from 'react';
import './StatCard.css';

const StatCard = ({ title, value, icon, type }) => {
  return (
    <div className={`stat-card stat-${type}`}>
      <div className="stat-card-content">
        <div className="stat-info">
          <span className="stat-title">{title}</span>
          <span className="stat-value">{value}</span>
        </div>
        <div className="stat-icon-wrapper">
          <span className="stat-icon">{icon}</span>
        </div>
      </div>
      <div className="stat-glow"></div>
    </div>
  );
};

export default StatCard;
