import React from 'react';
import './EventTrendChart.css';

const EventTrendChart = () => {
  // Mock data points for the trend
  const data = [10, 15, 8, 24, 45, 30, 60, 42, 55, 38, 70, 85, 65, 40, 20, 25];
  const max = Math.max(...data);
  const min = 0;
  
  // SVG dimensions
  const width = 800;
  const height = 150;
  const paddingX = 0;
  const paddingY = 20;
  
  const w = width - paddingX * 2;
  const h = height - paddingY * 2;
  
  const getCoordinates = (index, val) => {
    const x = (index / (data.length - 1)) * w + paddingX;
    const y = height - paddingY - ((val - min) / (max - min)) * h;
    return `${x},${y}`;
  };
  
  const points = data.map((val, i) => getCoordinates(i, val)).join(' ');
  
  // Create a closed path for the gradient fill
  const fillPath = `M ${paddingX},${height - paddingY} L ${points} L ${width - paddingX},${height - paddingY} Z`;

  return (
    <div className="event-trend-chart glass-panel">
      <div className="chart-header">
        <div className="chart-title-group">
          <h3>Activity Trend (24h)</h3>
          <span className="trend-stat highlight-yellow">▲ +14%</span>
        </div>
        <div className="chart-legends">
          <span className="c-legend"><span className="c-dot orange"></span> Total Events</span>
          <span className="c-legend"><span className="c-dot red"></span> Critical Alerts</span>
        </div>
      </div>
      
      <div className="chart-container">
        <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className="trend-svg">
          <defs>
            <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(245, 158, 11, 0.4)" />
              <stop offset="100%" stopColor="rgba(245, 158, 11, 0)" />
            </linearGradient>
            
            <linearGradient id="criticalGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(239, 68, 68, 0.3)" />
              <stop offset="100%" stopColor="rgba(239, 68, 68, 0)" />
            </linearGradient>
          </defs>
          
          {/* Grid Lines */}
          <line x1="0" y1={paddingY} x2={width} y2={paddingY} className="chart-grid" />
          <line x1="0" y1={height / 2} x2={width} y2={height / 2} className="chart-grid" />
          <line x1="0" y1={height - paddingY} x2={width} y2={height - paddingY} className="chart-grid" />
          
          {/* Fill Area */}
          <path d={fillPath} fill="url(#trendGradient)" />
          
          {/* Main Trend Line */}
          <polyline points={points} className="trend-line orange-line" />
          
          {/* Critical Trend Line (mocked lower line) */}
          <polyline 
            points={data.map((val, i) => getCoordinates(i, val * 0.15)).join(' ')} 
            className="trend-line red-line" 
          />
          
          {/* Data Points on Main Line */}
          {data.map((val, i) => {
            const [x, y] = getCoordinates(i, val).split(',');
            return (
              <circle key={i} cx={x} cy={y} r="3" className="trend-point" />
            );
          })}
        </svg>
        
        <div className="chart-x-axis">
          <span>00:00</span>
          <span>06:00</span>
          <span>12:00</span>
          <span>18:00</span>
          <span>Now</span>
        </div>
      </div>
    </div>
  );
};

export default EventTrendChart;
