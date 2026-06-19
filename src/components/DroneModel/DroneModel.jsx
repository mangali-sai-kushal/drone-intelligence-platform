const DroneModal = ({
 drone,
 closeModal
}) => {

 if(!drone) return null;

 return (
  <div className="modal-overlay">

    <div className="modal-box">

      <h2>{drone.name}</h2>

      <p>ID: {drone.id}</p>

      <p>Status: {drone.status}</p>

      <p>Battery: {drone.battery}%</p>

      <p>Payload: {drone.payload}</p>

      <p>Flight Hours:
         {drone.flightHours}
      </p>

      <button
        onClick={closeModal}
      >
        Close
      </button>

    </div>

  </div>
 );
};

export default DroneModal;