export default function PatientInfoCard({ patient }) {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-semibold mb-4">
        Patient Information
      </h2>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-gray-500">Full Name</p>
          <p className="font-medium">{patient.fullName}</p>
        </div>

        <div>
          <p className="text-gray-500">Hospital Number</p>
          <p className="font-medium">{patient.hospitalNumber}</p>
        </div>

        <div>
          <p className="text-gray-500">Age</p>
          <p className="font-medium">{patient.age}</p>
        </div>

        <div>
          <p className="text-gray-500">Sex</p>
          <p className="font-medium">{patient.sex}</p>
        </div>

        <div>
          <p className="text-gray-500">Weight</p>
          <p className="font-medium">{patient.weight} kg</p>
        </div>
      </div>
    </div>
  );
}
