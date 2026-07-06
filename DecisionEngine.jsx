import { motion } from "framer-motion";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import AltRouteIcon from "@mui/icons-material/AltRoute";
import TrafficIcon from "@mui/icons-material/Traffic";
import LocalPoliceIcon from "@mui/icons-material/LocalPolice";

const recommendations = [
  {
    id: 1,
    icon: <TrafficIcon sx={{ color: "#3B82F6", fontSize: 30 }} />,
    title: "Increase Green Signal",
    location: "Junction 18",
    impact: "Traffic Delay ↓ 28%",
    priority: "High",
  },
  {
    id: 2,
    icon: <AltRouteIcon sx={{ color: "#10B981", fontSize: 30 }} />,
    title: "Reroute Public Buses",
    location: "Route B",
    impact: "Travel Time ↓ 15%",
    priority: "Medium",
  },
  {
    id: 3,
    icon: <LocalPoliceIcon sx={{ color: "#F59E0B", fontSize: 30 }} />,
    title: "Deploy Traffic Officers",
    location: "Downtown",
    impact: "Congestion ↓ 20%",
    priority: "Critical",
  },
];

function DecisionEngine() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-card rounded-2xl p-6 shadow-xl"
    >
      <div className="flex items-center gap-3 mb-6">
        <TrendingUpIcon sx={{ color: "#3B82F6", fontSize: 34 }} />
        <h2 className="text-2xl font-bold">
          Urban Decision Engine
        </h2>
      </div>

      <div className="space-y-4">

        {recommendations.map((item) => (

          <div
            key={item.id}
            className="bg-slate-800 rounded-xl p-5 hover:scale-[1.02] transition"
          >

            <div className="flex justify-between items-center">

              <div className="flex gap-3 items-center">

                {item.icon}

                <div>

                  <h3 className="font-bold">

                    {item.title}

                  </h3>

                  <p className="text-slate-400">

                    {item.location}

                  </p>

                </div>

              </div>

              <span
                className={`px-3 py-1 rounded-full text-sm
                ${
                  item.priority === "Critical"
                    ? "bg-red-600"
                    : item.priority === "High"
                    ? "bg-orange-500"
                    : "bg-green-600"
                }`}
              >
                {item.priority}
              </span>

            </div>

            <div className="mt-4">

              <p className="text-blue-400 font-semibold">

                Expected Improvement

              </p>

              <p className="text-xl mt-1">

                {item.impact}

              </p>

            </div>

            <button
              className="mt-5 w-full bg-blue-600 hover:bg-blue-700 rounded-lg py-3 font-semibold transition"
            >
              Apply Recommendation
            </button>

          </div>

        ))}

      </div>

    </motion.div>
  );
}

export default DecisionEngine;