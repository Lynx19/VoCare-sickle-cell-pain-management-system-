import { useEffect, useState } from "react";
import api from "../../api/axios";
import PatientRow from "./PatientRow";

function PatientList() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const res = await api.get("/patients");
        setPatients(res.data);
      } catch (err) {
        console.error("Failed to load patients", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPatients();
  }, []);

  if (loading) {
    return <div className="bg-white p-6 rounded-lg shadow">Loading patients...</div>;
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="font-semibold mb-4">Patients</h3>

      {patients.length === 0 ? (
        <p className="text-gray-500">No patients found</p>
      ) : (
      patients.map(patient => (
  <PatientRow
    key={patient._id}
    id={patient._id}
    fullName={patient.fullName}
    hospitalNumber={patient.hospitalNumber}
    age={patient.age}
    sex={patient.sex}
    weight={patient.weight}
  />
))

      )}
    </div>
  );
}

export default PatientList;
