import { motion } from "framer-motion";

const incidents = [
  {
    id: 1,
    location: "Junction 18",
    severity: "Critical",
    color: "bg-red-600",
    icon: "🔴",
    reason: "Major accident",
    eta: "45 min",
    action: "Dispatch emergency team immediately."
  },
  {
    id: 2,
    location: "Central Station",
    severity: "Medium",
    color: "bg-yellow-500",
    icon: "🟡",
    reason: "Heavy congestion",
    eta: "20 min",
    action: "Increase signal timing."
  },
  {
    id: 3,
    location: "Airport Route",
    severity: "Low",
    color: "bg-green-600",
    icon: "🟢",
    reason: "Moderate traffic",
    eta: "5 min",
    action: "Continue monitoring."
  }
];

function IncidentPanel() {
  return (
    <motion.div
      initial={{ x: 40, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-card rounded-2xl p-6 shadow-xl"
    >
      <h2 className="text-2xl font-bold mb-6">
        AI Incident Intelligence
      </h2>

      <div className="space-y-5">

        {incidents.map((item) => (

          <div
            key={item.id}
            className="bg-slate-800 rounded-xl p-4 hover:bg-slate-700 transition"
          >

            <div className="flex justify-between">

              <h3 className="font-bold text-lg">

                {item.icon} {item.location}

              </h3>

              <span
                className={`${item.color} px-3 py-1 rounded-full text-sm`}
              >
                {item.severity}
              </span>

            </div>

            <div className="mt-3 text-slate-300">

              <p>

                <strong>Reason:</strong> {item.reason}

              </p>

              <p className="mt-2">

                <strong>Expected Delay:</strong> {item.eta}

              </p>

            </div>

            <div className="mt-4 bg-blue-900 rounded-lg p-3">

              <p className="font-semibold">

                🤖 AI Recommendation

              </p>

              <p className="text-sm mt-2">

                {item.action}

              </p>

            </div>

          </div>

        ))}

      </div>

    </motion.div>
  );
}

export default IncidentPanel;