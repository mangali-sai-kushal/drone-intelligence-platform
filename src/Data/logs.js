export const logsData = [
  {
    id: "LOG-9923-A",
    timestamp: "2026-06-08T10:15:22",
    severity: "Critical",
    source: "AI Vision Engine",
    description: "Unauthorized vehicle detected entering restricted Sector Alpha.",
    droneId: "Drone 1 (Alpha-7)",
    operator: "Auto-Pilot",
    status: "Escalated"
  },
  {
    id: "LOG-9924-B",
    timestamp: "2026-06-08T10:18:05",
    severity: "Warning",
    source: "Telemetry Module",
    description: "Drone 3 experiencing minor GPS signal degradation due to cloud cover.",
    droneId: "Drone 3 (Delta-2)",
    operator: "Operator J. Smith",
    status: "Investigating"
  },
  {
    id: "LOG-9925-C",
    timestamp: "2026-06-08T10:25:10",
    severity: "Success",
    source: "Mission Control",
    description: "Routine perimeter scan completed successfully. No anomalies found.",
    droneId: "Drone 2 (Beta-4)",
    operator: "Auto-Pilot",
    status: "Resolved"
  },
  {
    id: "LOG-9926-D",
    timestamp: "2026-06-08T10:30:00",
    severity: "Information",
    source: "System Core",
    description: "Scheduled database backup completed.",
    droneId: "System",
    operator: "System Admin",
    status: "Resolved"
  },
  {
    id: "LOG-9927-E",
    timestamp: "2026-06-08T10:45:12",
    severity: "Critical",
    source: "Thermal Sensor",
    description: "High thermal signature detected near fuel depot. Possible fire or unauthorized entry.",
    droneId: "Drone 4 (Echo-9)",
    operator: "Operator K. Lee",
    status: "Open"
  },
  {
    id: "LOG-9928-F",
    timestamp: "2026-06-08T11:05:33",
    severity: "Warning",
    source: "Battery Management",
    description: "Drone 1 battery critically low (15%). Initiating return to base sequence.",
    droneId: "Drone 1 (Alpha-7)",
    operator: "Auto-Pilot",
    status: "Investigating"
  },
  {
    id: "LOG-9929-G",
    timestamp: "2026-06-08T11:15:00",
    severity: "Success",
    source: "Drone Operations",
    description: "Drone 5 deployed for aerial reconnaissance of Sector Charlie.",
    droneId: "Drone 5 (Foxtrot-1)",
    operator: "Operator J. Smith",
    status: "Resolved"
  },
  {
    id: "LOG-9930-H",
    timestamp: "2026-06-08T11:22:45",
    severity: "Information",
    source: "Network Subsystem",
    description: "Encrypted connection established with local law enforcement dispatch.",
    droneId: "System",
    operator: "Security Chief",
    status: "Resolved"
  }
];

export const timelineEvents = [
  { id: 1, time: "10:15 AM", title: "Alert Generated", description: "AI detected unauthorized vehicle in Sector Alpha.", status: "completed" },
  { id: 2, time: "10:16 AM", title: "Drone Deployed", description: "Drone 1 auto-deployed to intercept and monitor.", status: "completed" },
  { id: 3, time: "10:18 AM", title: "Operator Assigned", description: "Operator J. Smith took manual control.", status: "completed" },
  { id: 4, time: "10:20 AM", title: "Evidence Captured", description: "High-res photos and 4K video streams recorded.", status: "completed" },
  { id: 5, time: "10:25 AM", title: "Alert Escalated", description: "Incident escalated to Security Chief. Ground units dispatched.", status: "active" },
  { id: 6, time: "--:--", title: "Incident Resolved", description: "Awaiting final clearance from ground units.", status: "pending" }
];

export const systemHealthData = [
  { id: "ai", name: "AI Detection Engine", status: "Optimal", color: "success" },
  { id: "fleet", name: "Drone Fleet Network", status: "Warning (1 Offline)", color: "warning" },
  { id: "gps", name: "GPS Tracking", status: "Optimal", color: "success" },
  { id: "cam", name: "Camera Streams", status: "Optimal", color: "success" },
  { id: "alert", name: "Alert Processing", status: "Optimal", color: "success" },
  { id: "db", name: "Database Services", status: "Syncing", color: "info" }
];

export const recentEventsData = [
  { id: "EV-1", title: "Perimeter Breach", severity: "Critical", time: "10 mins ago", drone: "Drone 1" },
  { id: "EV-2", title: "Signal Interference", severity: "Warning", time: "45 mins ago", drone: "Drone 3" },
  { id: "EV-3", title: "Unauthorized Drone", severity: "Critical", time: "2 hours ago", drone: "Drone 4" }
];
