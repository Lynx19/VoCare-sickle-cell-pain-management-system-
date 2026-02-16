import StatCard from "./StatCard";

function StatsGrid() {
  return (
    <div className="grid grid-cols-4 gap-4 mb-6">
      <StatCard title="Patients" value="1000+" color="blue" />
      <StatCard title="Doctors" value="50+" color="green" />
      <StatCard title="Medications" value="500+" color="yellow" />
      <StatCard title="Total Visits" value="10,000+" color="purple" />
    </div>
  );
}

export default StatsGrid;
