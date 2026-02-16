import DashboardLayout from "../components/layout/DashBoardLayout";
import PatientList from "../components/dashboard/PatientList";

function Patients() {
  return (
    <DashboardLayout>
      <div>
        <h1 className="text-2xl font-semibold mb-4">Patients</h1>
        <PatientList />
      </div>
    </DashboardLayout>
  );
}

export default Patients;
