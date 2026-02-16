import DashboardLayout from "../components/layout/DashBoardLayout";
import StatsGrid from "../components/dashboard/StatGrid";
import ActivityOverview from "../components/dashboard/ActivityOverview";
import PatientList from "../components/dashboard/PatientList";
import MedicationAlerts from "../components/dashboard/MedicationAlerts";

function Dashboard() {
  return (
    <DashboardLayout>
      <StatsGrid />
      <MedicationAlerts />
      <ActivityOverview />
      <PatientList />
    </DashboardLayout>
  );
}

export default Dashboard;
