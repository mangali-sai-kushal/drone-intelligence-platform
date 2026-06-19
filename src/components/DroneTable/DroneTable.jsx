import "./DroneTable.css"
const DroneTable = ({ drones, onView }) => {
  return (
    <div className="drone-table-container ">    <table className="drone-table">

      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Status</th>
          <th>Battery</th>
          <th>Payload</th>
          <th>Hours</th>
          <th>Signal</th>
          <th>Firmware</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>

        {drones.map(drone => (
          <tr key={drone.id}>

            <td>{drone.id}</td>

            <td>{drone.name}</td>

            <td>{drone.status}</td>

            <td>{drone.battery}%</td>

            <td>{drone.payload}</td>

            <td>{drone.flightHours}</td>

            <td>{drone.signal}</td>

            <td>{drone.firmware}</td>

            <td>
              <button
                onClick={() => onView(drone)}
              >
                View
              </button>
            </td>

          </tr>
        ))}

      </tbody>

    </table>
    </div>

  );
};

export default DroneTable;