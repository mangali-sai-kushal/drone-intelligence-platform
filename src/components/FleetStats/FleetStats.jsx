import "./FleetStats.css";

const FleetStats = ({ drones }) => {

  const active =
    drones.filter(d => d.status === "ACTIVE").length;

  const standby =
    drones.filter(d => d.status === "STANDBY").length;

  const charging =
    drones.filter(d => d.status === "CHARGING").length;

  const maintenance =
    drones.filter(
      d => d.status === "MAINTENANCE"
    ).length;

  return (
    <div className="fleet-stats">

      <div className="stat-card">
        <h2>{active}</h2>
        <p>Active</p>
      </div>

      <div className="stat-card">
        <h2>{standby}</h2>
        <p>Standby</p>
      </div>

      <div className="stat-card">
        <h2>{charging}</h2>
        <p>Charging</p>
      </div>

      <div className="stat-card">
        <h2>{maintenance}</h2>
        <p>Maintenance</p>
      </div>

    </div>
  );
};

export default FleetStats;