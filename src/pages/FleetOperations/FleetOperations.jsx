import { useState } from "react";

import FleetStats from "../../components/FleetStats/FleetStats";
import DroneTable from "../../components/DroneTable/DroneTable";
import FleetChart from "../../components/FleetChart/FleetChart";
import DroneModal from "../../components/DroneModel/DroneModel";
import {drones} from "../../data/fleetData.js";
import MaintenanceTimeline from "../../components/MaintenanceTimeLine/MaintenanceTimeLine.jsx";


function FleetOperations() {

 const [selectedDrone,
 setSelectedDrone]
 = useState(null);

 return (

  <div className="fleet-page">

    <FleetStats
      drones={drones}
    />

    <DroneTable
      drones={drones}
      onView={setSelectedDrone}
    />

    <FleetChart
      drones={drones}
    />

    <DroneModal
      drone={selectedDrone}
      closeModal={() =>
      setSelectedDrone(null)}
    />
     <MaintenanceTimeline/>
  </div>
 );
}

export default FleetOperations;