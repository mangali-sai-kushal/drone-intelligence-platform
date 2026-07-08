import React from "react";
import { Wrench, Calendar, AlertTriangle, CheckCircle2 } from "lucide-react";
import "./MaintenanceTimeLine.css";

const upcomingSchedule = [
  {
    drone: "Scout-Alpha-02",
    task: "Gimbal Recalibration",
    date: "15-Jul-2026",
    technician: "Priya Singh",
    priority: "medium"
  },
  {
    drone: "Scout-Alpha-01",
    task: "Propeller & Motor Inspection",
    date: "22-Jul-2026",
    technician: "Marc Vance",
    priority: "low"
  },
  {
    drone: "Scout-Beta-01",
    task: "LiDAR Sensor Tuning",
    date: "29-Jul-2026",
    technician: "Anil Sharma",
    priority: "medium"
  }
];

const overdueList = [
  {
    drone: "Scout-Delta-01",
    task: "Motor & IMU Board replacement",
    dueDate: "08-Jul-2026",
    technician: "Vikram Patel",
    severity: "critical"
  }
];

const completedHistory = [
  {
    drone: "Scout-Gamma-01",
    task: "Compass Recalibration",
    compDate: "05-Jul-2026",
    technician: "Anil Sharma",
    notes: "Magnetic deviation resolved. Compass calibrated to < 0.2° target."
  },
  {
    drone: "Scout-Beta-02",
    task: "Routine Lubrication & Clean",
    compDate: "06-Jul-2026",
    technician: "Sarah Jenkins",
    notes: "Completed standard 50-hour service checks. Repaired small scratch on casing."
  }
];

export default function MaintenanceTimeline({ theme = "dark" }) {
  return (
    <div className={`maintenance-section theme-${theme}`}>
      <div className="section-title-bar">
        <h2>🛠️ Maintenance & Fleet Operations Depot</h2>
        <p>Monitor service lifecycles, schedules, and repair history</p>
      </div>

      <div className="maintenance-grid">
        
        {/* Overdue Alerts Panel */}
        <div className="maintenance-panel panel-overdue">
          <div className="panel-hdr">
            <h3 className="panel-title-text"><AlertTriangle size={16} /> Overdue Maintenance</h3>
            <span className="alert-count-pill">{overdueList.length} Alerts</span>
          </div>
          <div className="panel-body">
            {overdueList.map((item, idx) => (
              <div key={idx} className="depot-card card-overdue">
                <div className="card-lbl-row">
                  <span className="drone-tag">{item.drone}</span>
                  <span className="priority-pill critical">Overdue</span>
                </div>
                <h4>{item.task}</h4>
                <div className="card-meta">
                  <span>Due: <strong className="text-red">{item.dueDate}</strong></span>
                  <span>Tech: {item.technician}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Schedules Panel */}
        <div className="maintenance-panel panel-upcoming">
          <div className="panel-hdr">
            <h3 className="panel-title-text"><Calendar size={16} /> Upcoming Schedule</h3>
            <span className="upcoming-count-pill">{upcomingSchedule.length} Slotted</span>
          </div>
          <div className="panel-body">
            {upcomingSchedule.map((item, idx) => (
              <div key={idx} className="depot-card card-upcoming">
                <div className="card-lbl-row">
                  <span className="drone-tag">{item.drone}</span>
                  <span className={`priority-pill ${item.priority}`}>{item.priority}</span>
                </div>
                <h4>{item.task}</h4>
                <div className="card-meta">
                  <span>Date: <strong>{item.date}</strong></span>
                  <span>Tech: {item.technician}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Service Completed History Panel */}
        <div className="maintenance-panel panel-history">
          <div className="panel-hdr">
            <h3 className="panel-title-text"><CheckCircle2 size={16} /> Service History</h3>
            <span className="history-count-pill">{completedHistory.length} Completed</span>
          </div>
          <div className="panel-body">
            {completedHistory.map((item, idx) => (
              <div key={idx} className="depot-card card-completed">
                <div className="card-lbl-row">
                  <span className="drone-tag">{item.drone}</span>
                  <span className="priority-pill completed">Completed</span>
                </div>
                <h4>{item.task}</h4>
                <p className="card-notes">{item.notes}</p>
                <div className="card-meta">
                  <span>Date: <strong>{item.compDate}</strong></span>
                  <span>Tech: {item.technician}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}