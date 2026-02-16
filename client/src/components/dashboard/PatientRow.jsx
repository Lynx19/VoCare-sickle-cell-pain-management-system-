import { Link } from "react-router-dom";

function PatientRow({ id, fullName, hospitalNumber, age, sex, weight }) {
  return (
    <div className="flex justify-between items-center py-3 border-b last:border-none">
      <div>
        <p className="font-semibold text-slate-800">
          {fullName || "Unnamed Patient"}
        </p>
        <p className="text-sm text-gray-500">
          {hospitalNumber} • {age} yrs • {sex} • {weight}kg
        </p>
      </div>

      <Link
        to={`/patients/${id}`}
        className="text-blue-600 hover:underline text-sm"
      >
        View
      </Link>
    </div>
  );
}

export default PatientRow;
