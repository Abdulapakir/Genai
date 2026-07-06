import Layout from "../components/Layout";
import KPICard from "../components/KPICard";
import TrafficChart from "../components/TrafficChart";
import LiveMap from "../components/LiveMap";
import IncidentPanel from "../components/IncidentPanel";
import DecisionEngine from "../components/DecisionEngine";
import ChatWindow from "../components/ChatWindow";
import TrafficIcon from "@mui/icons-material/Traffic";
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CloudIcon from "@mui/icons-material/Cloud";

function Dashboard() {

return (

<Layout>

<div className="flex justify-between items-center mb-8">

<div>

<h1 className="text-4xl font-bold">

Urban Mobility Dashboard

</h1>

<p className="text-slate-400 mt-2">

AI Powered Decision Intelligence Platform

</p>

</div>

</div>

<div className="grid grid-cols-4 gap-6">

<KPICard
title="Congestion"
value="72%"
color="text-red-500"
icon={<TrafficIcon sx={{fontSize:45}}/>}
/>

<KPICard
title="Incidents"
value="18"
color="text-yellow-400"
icon={<WarningAmberIcon sx={{fontSize:45}}/>}
/>

<KPICard
title="Bus Delay"
value="12 min"
color="text-green-400"
icon={<DirectionsBusIcon sx={{fontSize:45}}/>}
/>

<KPICard
title="Weather"
value="Rain"
color="text-blue-400"
icon={<CloudIcon sx={{fontSize:45}}/>}
/>

</div>

<div className="grid grid-cols-3 gap-6 mt-8">

<div className="col-span-2">

<LiveMap/>

</div>

<div className="space-y-6">

<ChatWindow/>

<IncidentPanel/>

</div>

</div>

<div className="mt-8 bg-card rounded-2xl p-6">

    <h2 className="text-2xl font-bold mb-6">
        Traffic Prediction
    </h2>

    <TrafficChart/>

</div>

{/* 👇 PASTE THE NEW GRID HERE */}

<div className="grid grid-cols-2 gap-6 mt-8">

    <DecisionEngine/>

    <div className="bg-card rounded-2xl p-6">

        <h2 className="text-2xl font-bold mb-6">
            City Performance
        </h2>

        <div className="space-y-5">

            <div>

                <div className="flex justify-between">
                    <span>Traffic Flow</span>
                    <span>81%</span>
                </div>

                <div className="w-full bg-slate-700 rounded-full h-3 mt-2">
                    <div className="bg-blue-500 h-3 rounded-full w-4/5"></div>
                </div>

            </div>

            <div>

                <div className="flex justify-between">
                    <span>Public Transport</span>
                    <span>72%</span>
                </div>

                <div className="w-full bg-slate-700 rounded-full h-3 mt-2">
                    <div className="bg-green-500 h-3 rounded-full w-3/4"></div>
                </div>

            </div>

            <div>

                <div className="flex justify-between">
                    <span>Emergency Response</span>
                    <span>95%</span>
                </div>

                <div className="w-full bg-slate-700 rounded-full h-3 mt-2">
                    <div className="bg-red-500 h-3 rounded-full w-[95%]"></div>
                </div>

            </div>

            <div>

                <div className="flex justify-between">
                    <span>Signal Efficiency</span>
                    <span>89%</span>
                </div>

                <div className="w-full bg-slate-700 rounded-full h-3 mt-2">
                    <div className="bg-yellow-500 h-3 rounded-full w-[89%]"></div>
                </div>

            </div>

        </div>

    </div>

</div>

</Layout>

);

}

export default Dashboard;