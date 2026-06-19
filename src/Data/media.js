export const mediaStats = [
  { id: 'videos', title: 'Total Videos', value: '4,281', icon: '📹', type: 'total' },
  { id: 'images', title: 'Images Captured', value: '18.5K', icon: '📸', type: 'info' },
  { id: 'thermal', title: 'Thermal Captures', value: '842', icon: '🔥', type: 'warning' },
  { id: 'audio', title: 'Audio Recordings', value: '156', icon: '🎙️', type: 'total' },
  { id: 'feeds', title: 'Active Drone Feeds', value: '12', icon: '🚁', type: 'active' },
  { id: 'storage', title: 'Storage Usage', value: '84%', icon: '💾', type: 'critical' }
];

export const mediaItems = [
  {
    id: 'MED-01',
    type: 'Thermal',
    droneId: 'Drone 4 (Echo-9)',
    timestamp: '2026-06-08T23:14:48Z',
    location: 'Sector Alpha - Fence Line',
    threatScore: 85,
    duration: '02:15',
    thumbnail: '/media/thermal.png',
    aiDetection: 'Heat Signature Anomaly'
  },
  {
    id: 'MED-02',
    type: 'Video',
    droneId: 'Drone 1 (Alpha-7)',
    timestamp: '2026-06-08T14:30:00Z',
    location: 'Industrial Complex',
    threatScore: 12,
    duration: '14:20',
    thumbnail: '/media/drone.png',
    aiDetection: 'Multiple Vehicles'
  },
  {
    id: 'MED-03',
    type: 'Night Vision',
    droneId: 'Drone 3 (Delta-2)',
    timestamp: '2026-06-08T02:45:10Z',
    location: 'Perimeter Fence East',
    threatScore: 92,
    duration: '05:45',
    thumbnail: '/media/nightvision.png',
    aiDetection: 'Motion Detected'
  },
  {
    id: 'MED-04',
    type: 'Image',
    droneId: 'Drone 1 (Alpha-7)',
    timestamp: '2026-06-08T15:00:22Z',
    location: 'Main Access Road',
    threatScore: 5,
    duration: '--:--',
    thumbnail: '/media/drone.png',
    aiDetection: 'None'
  }
];

export const activeDrones = [
  {
    id: 'Drone 1 (Alpha-7)',
    status: 'Patrolling',
    battery: 84,
    signal: 98,
    location: 'Sector Alpha',
    cameraMode: 'Standard 4K',
    stats: { images: 145, videos: 12, thermal: 0 },
    recentCaptures: ['/media/drone.png', '/media/drone.png', '/media/drone.png']
  },
  {
    id: 'Drone 4 (Echo-9)',
    status: 'Investigating',
    battery: 45,
    signal: 72,
    location: 'North Fence',
    cameraMode: 'Thermal / IR',
    stats: { images: 22, videos: 4, thermal: 18 },
    recentCaptures: ['/media/thermal.png', '/media/thermal.png', '/media/thermal.png']
  },
  {
    id: 'Drone 3 (Delta-2)',
    status: 'Returning',
    battery: 15,
    signal: 95,
    location: 'East Perimeter',
    cameraMode: 'Night Vision',
    stats: { images: 88, videos: 2, thermal: 0 },
    recentCaptures: ['/media/nightvision.png', '/media/nightvision.png', '/media/nightvision.png']
  }
];

export const evidenceFolders = [
  { id: 'F1', title: 'Unauthorized Entry', count: 14, threat: 'High', date: '2026-06-08', drone: 'Drone 3', status: 'Active Investigation' },
  { id: 'F2', title: 'Suspicious Vehicle', count: 42, threat: 'Medium', date: '2026-06-07', drone: 'Drone 4', status: 'Under Review' },
  { id: 'F3', title: 'Perimeter Breach', count: 128, threat: 'Critical', date: '2026-06-05', drone: 'Multiple', status: 'Resolved' },
  { id: 'F4', title: 'Thermal Anomaly', count: 8, threat: 'High', date: '2026-06-08', drone: 'Drone 4', status: 'Active Investigation' },
];

export const mediaTimelineEvents = [
  { id: 1, time: '23:14', source: 'Drone 4', type: 'Thermal', detection: 'Vehicle Engine Heat', location: 'North Fence' },
  { id: 2, time: '15:00', source: 'Drone 1', type: 'Image', detection: 'Logistics Trucks', location: 'Main Access' },
  { id: 3, time: '14:30', source: 'Drone 1', type: 'Video', detection: 'Multiple Vehicles', location: 'Industrial Complex' },
  { id: 4, time: '02:45', source: 'Drone 3', type: 'Night Vision', detection: 'Fence Motion', location: 'East Perimeter' }
];
