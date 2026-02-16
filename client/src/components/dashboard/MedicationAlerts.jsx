import { useEffect, useMemo, useState } from "react";
import api from "../../api/axios";

function MedicationAlerts() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAlerts = async () => {
    try {
      const res = await api.get(
        "/medications/alerts/patients?windowMinutes=30&groupBy=patient"
      );
      setAlerts(res.data);
    } catch (error) {
      console.error("Failed to load medication alerts", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlerts();

    const intervalId = setInterval(fetchAlerts, 60000);
    return () => clearInterval(intervalId);
  }, []);

  const now = useMemo(() => new Date(), [alerts.length]);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        Loading medication alerts...
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Medication Alerts</h3>
        <span className="text-xs text-gray-500">
          Next 30 minutes
        </span>
      </div>

      {alerts.length === 0 ? (
        <p className="text-gray-500">No due medications</p>
      ) : (
        <div className="space-y-3">
          {alerts.map(alert => {
            const dueTime = new Date(alert.nextMedication.nextDueTime);
            const isOverdue = dueTime <= now;
            const patientName =
              typeof alert.patientName === "string" && alert.patientName.trim()
                ? alert.patientName.trim()
                : "Unknown patient";

            return (
              <div
                key={`${alert.patientId}-${alert.nextMedication.nextDueTime}`}
                className="border rounded-lg p-4 flex items-start justify-between"
              >
                <div>
                  <p className="font-semibold text-slate-800">
                    Patient: {patientName}
                  </p>
                  <p className="text-sm text-gray-600">
                    {alert.nextMedication.medicationName} • {alert.nextMedication.dose} • {alert.nextMedication.route}
                  </p>
                  <p className="text-sm text-gray-600">
                    Due:{" "}
                    <strong>
                      {dueTime.toLocaleString()}
                    </strong>
                  </p>
                  <p className="text-xs text-gray-500">
                    {alert.dueCount} medication{alert.dueCount === 1 ? "" : "s"} due
                  </p>
                </div>

                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    isOverdue
                      ? "bg-red-100 text-red-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {isOverdue ? "Overdue" : "Due soon"}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default MedicationAlerts;
