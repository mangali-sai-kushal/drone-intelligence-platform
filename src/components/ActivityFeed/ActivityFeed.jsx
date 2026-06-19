import React from 'react';

const ActivityFeed = () => {
  return (
    <div className="glass-panel activity-feed">
      <h3 className="panel-title">Activity Feed</h3>
      <div style={{ padding: '20px', color: 'var(--text-secondary)' }}>
        No recent activity.
      </div>
    </div>
  );
};

export default ActivityFeed;
