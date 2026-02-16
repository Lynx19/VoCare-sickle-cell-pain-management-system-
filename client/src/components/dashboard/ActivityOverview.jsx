import { useEffect, useMemo, useState } from "react";
import api from "../../api/axios";

function ActivityOverview() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeeklySevere = async () => {
      try {
        const res = await api.get("/pain-scores/weekly-severe");
        const formatted = res.data.map(item => {
          const date = new Date(`${item.date}T00:00:00`);
          const label = date.toLocaleDateString("en-US", {
            weekday: "short"
          });
          return { label, value: item.count };
        });
        setData(formatted);
      } catch (error) {
        console.error("Failed to load severe pain activity", error);
      } finally {
        setLoading(false);
      }
    };

    fetchWeeklySevere();
  }, []);

  const maxValue = Math.max(...data.map(item => item.value), 1);
  const chartData = useMemo(() => data, [data]);

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Severe Pain Activity</h3>
        <span className="text-xs text-gray-500">Last 7 days</span>
      </div>

      {loading ? (
        <div className="h-48 flex items-center justify-center text-gray-400">
          Loading chart...
        </div>
      ) : chartData.length === 0 ? (
        <div className="h-48 flex items-center justify-center text-gray-400">
          No severe pain records this week
        </div>
      ) : (
        <div className="h-48 flex items-end gap-3">
          {chartData.map(item => {
            const heightPercent = (item.value / maxValue) * 100;

            return (
              <div key={item.label} className="flex-1 flex flex-col items-center">
                <div className="w-full flex items-end">
                  <div className="w-full bg-slate-100 rounded-md h-40 flex items-end">
                    <div
                      className="w-full bg-blue-600 rounded-md transition-all"
                      style={{ height: `${heightPercent}%` }}
                      aria-label={`${item.label} severe pain ${item.value}`}
                      role="img"
                    />
                  </div>
                </div>
                <span className="mt-2 text-xs text-gray-600">{item.label}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ActivityOverview;
