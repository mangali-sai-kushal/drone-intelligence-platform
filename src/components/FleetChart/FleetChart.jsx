import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";
import "./FleetChart.css";

const CustomTooltip = ({ active, payload, theme }) => {
  if (active && payload && payload.length) {
    return (
      <div className={`chart-tooltip-wrapper theme-${theme}`}>
        <p className="tooltip-title">{payload[0].payload.name}</p>
        <span className="tooltip-value">
          Air-time: <strong>{payload[0].value} hours</strong>
        </span>
        <span className="tooltip-sub">Model: {payload[0].payload.model}</span>
      </div>
    );
  }
  return null;
};

export default function FleetChart({ drones, theme = "dark" }) {
  const barColor = theme === "light" ? "#2563eb" : "#facc15";
  const gridColor = theme === "light" ? "#e2e8f0" : "#2a2a2a";

  return (
    <div className={`fleet-chart-card glass-panel theme-${theme}`}>
      <div className="chart-header">
        <h3 className="panel-title">
          <span>📊</span> Fleet Air-Time Analytics
        </h3>
        <span className="chart-subtitle">Cumulative Flight Hours Logged</span>
      </div>

      <div className="chart-container-wrapper">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={drones} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis 
              dataKey="name" 
              tick={{ fill: theme === "light" ? "#64748b" : "#8e8e8e", fontSize: 10 }}
              stroke={gridColor}
            />
            <YAxis 
              tick={{ fill: theme === "light" ? "#64748b" : "#8e8e8e", fontSize: 10 }}
              stroke={gridColor}
            />
            <Tooltip content={<CustomTooltip theme={theme} />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
            <Bar 
              dataKey="flightHours" 
              fill={barColor} 
              radius={[6, 6, 0, 0]} 
              maxBarSize={45}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}