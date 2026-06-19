import {
 BarChart,
 Bar,
 XAxis,
 YAxis,
 Tooltip,
 ResponsiveContainer
} from "recharts";
const FleetChart = ({ drones }) => {

  return (

    <ResponsiveContainer
      width="100%"
      height={350}
    >

      <BarChart data={drones}>

        <XAxis dataKey="name" />

        <YAxis />

        <Tooltip />

        <Bar
          dataKey="flightHours"
          radius={[8,8,0,0]}
        />

      </BarChart>

    </ResponsiveContainer>

  );
};

export default FleetChart;