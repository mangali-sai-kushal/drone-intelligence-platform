import "../MaintenanceTimeLine/MaintenanceTimeLine.css";
const maintenanceData = [
  {
    drone: "Scout-Alpha-01",
    task: "battery_replacement",
    time: "13:30",
    technician: "Raj Kumar",
    description: "Battery replacement due to degradation"
  },

  {
    drone: "Scout-Alpha-02",
    task: "firmware_update",
    time: "19:30",
    technician: "Priya Singh",
    description: "Updated to v3.2.1"
  },

  {
    drone: "Scout-Beta-01",
    task: "camera_calibration",
    time: "15:30",
    technician: "Anil Sharma",
    description: "LIDAR sensor recalibration"
  },

  {
    drone: "Scout-Delta-01",
    task: "motor_replacement",
    time: "12:30",
    technician: "Vikram Patel",
    description: "Motor replacement in progress"
  }
];

function MaintenanceTimeline() {
  return (
    <div className="timeline-card">

      <h3>Maintenance Schedule</h3>

      <div className="timeline">

        {maintenanceData.map((item, index) => (

          <div
            className="timeline-item"
            key={index}
          >

            <div className="timeline-dot"></div>

            <div className="timeline-content">

              <h4>
                {item.drone} - {item.task}
              </h4>

              <span>{item.time}</span>

              <p>
                Tech: {item.technician}
              </p>

              <small>
                {item.description}
              </small>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default MaintenanceTimeline;