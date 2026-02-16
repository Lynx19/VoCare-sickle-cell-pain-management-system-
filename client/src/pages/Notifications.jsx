import { useEffect, useState } from "react";
import DashboardLayout from "../components/layout/DashBoardLayout";
import api from "../api/axios";

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await api.get("/administer/history");
        setNotifications(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Failed to load notification history", err);
        setError("Unable to load notification history.");
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  return (
    <DashboardLayout>
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Notification History</h2>
          <span className="text-sm text-gray-500">
            {notifications.length} record{notifications.length === 1 ? "" : "s"}
          </span>
        </div>

        {loading && (
          <p className="text-gray-500">Loading notifications...</p>
        )}

        {!loading && error && (
          <p className="text-red-600">{error}</p>
        )}

        {!loading && !error && notifications.length === 0 && (
          <p className="text-gray-500">No administrations recorded yet.</p>
        )}

        {!loading && !error && notifications.length > 0 && (
          <div className="space-y-3">
            {notifications.map(notification => (
              <div
                key={notification.id}
                className="border rounded-lg p-4 bg-slate-50"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold text-slate-800">
                      {notification.patientName || "Unknown patient"}
                    </p>
                    <p className="text-sm text-gray-600">
                      {notification.medicationName || "Medication"} -{" "}
                      {notification.dose || "Dose"} -{" "}
                      {notification.route || "Route"}
                    </p>
                    <p className="text-xs text-gray-500">
                      Administered by{" "}
                      {notification.administeredByName ||
                        notification.administeredByRole ||
                        "Nurse"}
                    </p>
                  </div>
                  <span className="text-xs text-gray-500 whitespace-nowrap">
                    {notification.administeredAt
                      ? new Date(notification.administeredAt).toLocaleString()
                      : "Time unknown"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

export default Notifications;
