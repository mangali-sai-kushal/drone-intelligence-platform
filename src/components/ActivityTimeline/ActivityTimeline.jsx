import React from 'react';
import './ActivityTimeline.css';

const ActivityTimeline = ({ events }) => {
  return (
    <div className="glass-panel activity-timeline">
      <h3 className="panel-title">
        <span className="icon">⏱️</span> Mission Log
      </h3>
      <div className="timeline-container">
        {events && events.map((event, index) => {
          let nodeColor = 'gray';
          let icon = '⏺';
          
          const title = event.title.toLowerCase();
          if (title.includes('alert') || title.includes('detect')) { nodeColor = 'red'; icon = '🚨'; }
          else if (title.includes('deploy')) { nodeColor = 'blue'; icon = '🚁'; }
          else if (title.includes('assign')) { nodeColor = 'cyan'; icon = '👤'; }
          else if (title.includes('evidence') || title.includes('capture')) { nodeColor = 'green'; icon = '📸'; }
          else if (title.includes('resolve')) { nodeColor = 'gray'; icon = '✅'; }

          return (
            <div key={event.id} className={`timeline-node ${event.status} color-${nodeColor}`}>
              <div className="timeline-marker">
                <div className={`marker-dot ${event.status === 'active' ? 'active-glow' : ''}`}>
                  <span className="node-icon">{icon}</span>
                </div>
                {index < events.length - 1 && <div className="marker-line"></div>}
              </div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <span className="timeline-time">{event.time}</span>
                  <span className={`timeline-event-title text-${nodeColor}`}>{event.title}</span>
                </div>
                <p className="timeline-desc">{event.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ActivityTimeline;
