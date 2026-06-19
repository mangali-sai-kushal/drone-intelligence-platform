import React from 'react';
import './RecommendedActions.css';

const RecommendedActions = ({ severity }) => {
  const getActions = (sev) => {
    switch (sev?.toLowerCase()) {
      case 'critical':
        return [
          'Dispatch security team immediately.',
          'Activate lockdown protocol.',
          'Notify command center.'
        ];
      case 'high':
        return [
          'Send nearest patrol unit.',
          'Increase surveillance.'
        ];
      case 'medium':
        return [
          'Monitor area continuously.'
        ];
      case 'low':
      default:
        return [
          'Log event for review.'
        ];
    }
  };

  const actions = getActions(severity);

  return (
    <div className="recommended-actions">
      <h3>Recommended Actions</h3>
      <ul className="action-checklist">
        {actions.map((action, index) => (
          <li key={index}>
            <label className="checkbox-label">
              <input type="checkbox" />
              <span className="action-text">{action}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecommendedActions;
