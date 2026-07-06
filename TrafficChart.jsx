import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    Tooltip
} from "recharts";

const data = [
    { time: "8 AM", traffic: 40 },
    { time: "9 AM", traffic: 62 },
    { time: "10 AM", traffic: 75 },
    { time: "11 AM", traffic: 58 },
    { time: "12 PM", traffic: 91 },
    { time: "1 PM", traffic: 73 },
    { time: "2 PM", traffic: 67 }
];

function TrafficChart() {
    return (
        <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data}>
                <XAxis dataKey="time" stroke="#94A3B8" />
                <Tooltip />
                <Area
                    type="monotone"
                    dataKey="traffic"
                    stroke="#3B82F6"
                    fill="#2563EB"
                />
            </AreaChart>
        </ResponsiveContainer>
    );
}

export default TrafficChart;