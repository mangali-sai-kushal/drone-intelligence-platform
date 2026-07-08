export const drones = [
  {
    id: "DRONE-001",
    name: "Scout-Alpha-01",
    model: "Scout Wing Pro",
    pilot: "Marcus Vance",
    mission: "Border Security Surveillance",
    status: "ACTIVE",
    battery: 72,
    signal: -45,
    gps: "15.8281, 78.0373",
    latitude: 15.8281,
    longitude: 78.0373,
    lastSeen: "Just Now",
    flightHours: 487.5,
    image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
    specifications: {
      weight: "4.2 kg",
      batteryType: "LiPo 6S 22000mAh",
      maxFlightTime: "45 mins",
      maxSpeed: "65 km/h",
      payload: "Thermal EO/IR Tri-Sensor Gimbal"
    },
    telemetry: {
      altitude: 120,
      speed: 48,
      heading: 145,
      pitch: 2.4,
      roll: -1.2
    },
    batteryHealth: {
      healthPercent: 94,
      temperature: "34°C",
      cycles: 112,
      voltage: "22.8 V"
    },
    sensorStatus: {
      gimbal: "NORMAL",
      gps: "EXCELLENT (18 Sats)",
      compass: "NORMAL",
      imu: "NORMAL"
    },
    firmware: "v3.2.1",
    recentAlerts: [
      { id: "A-1", severity: "warning", message: "Gusty winds detected above 30km/h", time: "10 mins ago" }
    ],
    flightHistory: [
      { date: "07-Jul-2026", duration: "38 mins", mission: "Area Patrol", pilot: "Marcus Vance" },
      { date: "05-Jul-2026", duration: "42 mins", mission: "Search & Rescue", pilot: "Marcus Vance" }
    ],
    maintenanceSchedule: {
      nextService: "22-Jul-2026",
      type: "Propeller & Motor Inspection"
    }
  },
  {
    id: "DRONE-002",
    name: "Scout-Alpha-02",
    model: "Scout Wing Pro",
    pilot: "Elena Rostova",
    mission: "Perimeter Security A",
    status: "ACTIVE",
    battery: 56,
    signal: -52,
    gps: "15.8312, 78.0415",
    latitude: 15.8312,
    longitude: 78.0415,
    lastSeen: "2 mins ago",
    flightHours: 523.2,
    image: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=600&q=80",
    specifications: {
      weight: "4.2 kg",
      batteryType: "LiPo 6S 22000mAh",
      maxFlightTime: "45 mins",
      maxSpeed: "65 km/h",
      payload: "High-Res Zoom Zoom Camera"
    },
    telemetry: {
      altitude: 95,
      speed: 32,
      heading: 270,
      pitch: -1.1,
      roll: 3.5
    },
    batteryHealth: {
      healthPercent: 89,
      temperature: "38°C",
      cycles: 148,
      voltage: "22.4 V"
    },
    sensorStatus: {
      gimbal: "NORMAL",
      gps: "GOOD (14 Sats)",
      compass: "NORMAL",
      imu: "NORMAL"
    },
    firmware: "v3.2.1",
    recentAlerts: [],
    flightHistory: [
      { date: "08-Jul-2026", duration: "25 mins", mission: "Routine Recon", pilot: "Elena Rostova" },
      { date: "07-Jul-2026", duration: "35 mins", mission: "Perimeter Check", pilot: "Elena Rostova" }
    ],
    maintenanceSchedule: {
      nextService: "15-Jul-2026",
      type: "Gimbal Recalibration"
    }
  },
  {
    id: "DRONE-003",
    name: "Scout-Beta-01",
    model: "Survey Hawk Lidar",
    pilot: "David Chen",
    mission: "Volumetric Pit Survey",
    status: "ACTIVE",
    battery: 18,
    signal: -38,
    gps: "15.8220, 78.0250",
    latitude: 15.8220,
    longitude: 78.0250,
    lastSeen: "Just Now",
    flightHours: 342.7,
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=600&q=80",
    specifications: {
      weight: "6.8 kg",
      batteryType: "Solid State 8S 32000mAh",
      maxFlightTime: "55 mins",
      maxSpeed: "50 km/h",
      payload: "Riegl Mini-VUX LiDAR + RGB"
    },
    telemetry: {
      altitude: 140,
      speed: 15,
      heading: 12,
      pitch: 0.5,
      roll: -0.2
    },
    batteryHealth: {
      healthPercent: 97,
      temperature: "41°C",
      cycles: 42,
      voltage: "29.2 V"
    },
    sensorStatus: {
      gimbal: "NORMAL",
      gps: "EXCELLENT (21 Sats)",
      compass: "NORMAL",
      imu: "NORMAL"
    },
    firmware: "v3.2.1",
    recentAlerts: [
      { id: "A-2", severity: "critical", message: "Critical Battery Level (< 20%)", time: "1 min ago" }
    ],
    flightHistory: [
      { date: "07-Jul-2026", duration: "50 mins", mission: "Topographical Scan", pilot: "David Chen" }
    ],
    maintenanceSchedule: {
      nextService: "29-Jul-2026",
      type: "LiDAR Sensor Tuning"
    }
  },
  {
    id: "DRONE-004",
    name: "Scout-Beta-02",
    model: "Survey Hawk Lidar",
    pilot: "Sarah Jenkins",
    mission: "Infrastructure Mapping",
    status: "IDLE",
    battery: 94,
    signal: -35,
    gps: "15.8401, 78.0523",
    latitude: 15.8401,
    longitude: 78.0523,
    lastSeen: "5 mins ago",
    flightHours: 421.4,
    image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
    specifications: {
      weight: "6.8 kg",
      batteryType: "Solid State 8S 32000mAh",
      maxFlightTime: "55 mins",
      maxSpeed: "50 km/h",
      payload: "Riegl Mini-VUX LiDAR + RGB"
    },
    telemetry: {
      altitude: 0,
      speed: 0,
      heading: 0,
      pitch: 0,
      roll: 0
    },
    batteryHealth: {
      healthPercent: 96,
      temperature: "24°C",
      cycles: 55,
      voltage: "33.2 V"
    },
    sensorStatus: {
      gimbal: "NORMAL",
      gps: "STANDBY (12 Sats)",
      compass: "NORMAL",
      imu: "NORMAL"
    },
    firmware: "v3.2.1",
    recentAlerts: [],
    flightHistory: [
      { date: "06-Jul-2026", duration: "45 mins", mission: "Highways Mapping", pilot: "Sarah Jenkins" }
    ],
    maintenanceSchedule: {
      nextService: "12-Jul-2026",
      type: "Routine Lubrication & Clean"
    }
  },
  {
    id: "DRONE-005",
    name: "Scout-Gamma-01",
    model: "Eco Patrol Quad",
    pilot: "Anil Sharma",
    mission: "Ecological Runoff Tracking",
    status: "IDLE",
    battery: 98,
    signal: -48,
    gps: "15.8105, 78.0352",
    latitude: 15.8105,
    longitude: 78.0352,
    lastSeen: "12 mins ago",
    flightHours: 612.8,
    image: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=600&q=80",
    specifications: {
      weight: "2.8 kg",
      batteryType: "LiPo 4S 16000mAh",
      maxFlightTime: "35 mins",
      maxSpeed: "60 km/h",
      payload: "Multispectral Quad-Sensor"
    },
    telemetry: {
      altitude: 0,
      speed: 0,
      heading: 180,
      pitch: 0,
      roll: 0
    },
    batteryHealth: {
      healthPercent: 82,
      temperature: "22°C",
      cycles: 204,
      voltage: "16.8 V"
    },
    sensorStatus: {
      gimbal: "NORMAL",
      gps: "STANDBY",
      compass: "DEVIATION DETECTED",
      imu: "NORMAL"
    },
    firmware: "v3.2.0",
    recentAlerts: [
      { id: "A-3", severity: "warning", message: "Compass calibration deviation warning", time: "1 hour ago" }
    ],
    flightHistory: [
      { date: "05-Jul-2026", duration: "30 mins", mission: "Runoff Scan B", pilot: "Anil Sharma" }
    ],
    maintenanceSchedule: {
      nextService: "10-Jul-2026",
      type: "Compass Sensor Recalibration"
    }
  },
  {
    id: "DRONE-006",
    name: "Scout-Delta-01",
    model: "Heavy Lift Octa",
    pilot: "Vikram Patel",
    mission: "Scheduled Motor Overhaul",
    status: "MAINTENANCE",
    battery: 12,
    signal: 0,
    gps: "15.8502, 78.0608",
    latitude: 15.8502,
    longitude: 78.0608,
    lastSeen: "1 day ago",
    flightHours: 445.1,
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=600&q=80",
    specifications: {
      weight: "12.5 kg",
      batteryType: "LiPo 12S 44000mAh (Dual)",
      maxFlightTime: "30 mins (Loaded)",
      maxSpeed: "45 km/h",
      payload: "Custom Cargo Drop System"
    },
    telemetry: {
      altitude: 0,
      speed: 0,
      heading: 0,
      pitch: 0,
      roll: 0
    },
    batteryHealth: {
      healthPercent: 78,
      temperature: "21°C",
      cycles: 280,
      voltage: "44.2 V"
    },
    sensorStatus: {
      gimbal: "DISCONNECTED",
      gps: "OFFLINE",
      compass: "OFFLINE",
      imu: "ERROR"
    },
    firmware: "v3.2.0",
    recentAlerts: [
      { id: "A-4", severity: "critical", message: "IMU self-test failure on startup", time: "1 day ago" }
    ],
    flightHistory: [
      { date: "02-Jul-2026", duration: "12 mins", mission: "Payload Delivery", pilot: "Vikram Patel" }
    ],
    maintenanceSchedule: {
      nextService: "08-Jul-2026 (OVERDUE)",
      type: "Replacement of Brushless Motor M4 & IMU Board"
    }
  },
  {
    id: "DRONE-007",
    name: "Scout-Delta-02",
    model: "Heavy Lift Octa",
    pilot: "Priya Singh",
    mission: "Emergency Material Transit",
    status: "OFFLINE",
    battery: 0,
    signal: 0,
    gps: "15.8208, 78.0156",
    latitude: 15.8208,
    longitude: 78.0156,
    lastSeen: "3 hours ago",
    flightHours: 198.4,
    image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
    specifications: {
      weight: "12.5 kg",
      batteryType: "LiPo 12S 44000mAh (Dual)",
      maxFlightTime: "30 mins (Loaded)",
      maxSpeed: "45 km/h",
      payload: "Thermal EO/IR Tri-Sensor Gimbal"
    },
    telemetry: {
      altitude: 0,
      speed: 0,
      heading: 0,
      pitch: 0,
      roll: 0
    },
    batteryHealth: {
      healthPercent: 91,
      temperature: "25°C",
      cycles: 82,
      voltage: "0.0 V (Disconnected)"
    },
    sensorStatus: {
      gimbal: "OFFLINE",
      gps: "OFFLINE",
      compass: "OFFLINE",
      imu: "OFFLINE"
    },
    firmware: "v3.2.1",
    recentAlerts: [
      { id: "A-5", severity: "warning", message: "Signal connection lost", time: "3 hours ago" }
    ],
    flightHistory: [
      { date: "08-Jul-2026", duration: "18 mins", mission: "Cargo Drop B", pilot: "Priya Singh" }
    ],
    maintenanceSchedule: {
      nextService: "26-Jul-2026",
      type: "RF Transceiver Diagnostics"
    }
  }
];