import { useEffect, useState } from "react";
import api from "../../api/axios";
import MedicationOrderModal from "../patients/medicationOrderModal";
import MedicationOrderCard from "../patients/MedicationOrderCard";

function AdmissionInfoCard({ admission, onStatusUpdate }) {
  const [showMedicationModal, setShowMedicationModal] = useState(false);
  const [medications, setMedications] = useState([]);

  /* -----------------------------
     Fetch medications
  ------------------------------ */
  const fetchMedications = async () => {
    try {
      const res = await api.get(
        `/medications/admission/${admission._id}`
      );
      setMedications(res.data);
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      console.error("Failed to load medications");
    }
  };

 useEffect(() => {
  let isMounted = true;

  const loadMedications = async () => {
    if (admission.status !== "Active") return;

    try {
      const res = await api.get(
        `/medications/admission/${admission._id}`
      );

      if (isMounted) {
        setMedications(res.data);
      }
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      console.error("Failed to load medications");
    }
  };

  loadMedications();

  return () => {
    isMounted = false;
  };
}, [admission._id, admission.status]);


  /* -----------------------------
     Discharge patient
  ------------------------------ */
  const handleDischarge = async () => {
    const confirm = window.confirm(
      "Are you sure you want to discharge this patient?"
    );
    if (!confirm) return;

    try {
      const res = await api.patch(
        `/admissions/${admission._id}/status`,
        { status: "Discharged" }
      );

      onStatusUpdate?.(res.data);
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      alert("Failed to update admission status");
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-5 space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-slate-800">
          {admission.diagnosis}
        </h3>

        <span
          className={`px-3 py-1 text-xs rounded-full ${
            admission.status === "Active"
              ? "bg-green-100 text-green-700"
              : "bg-gray-100 text-gray-600"
          }`}
        >
          {admission.status}
        </span>
      </div>

      {/* Doctor */}
      <p className="text-sm text-gray-600">
        Admitted By: <strong>Dr. {admission.doctorName}</strong>
      </p>

      <p className="text-sm text-gray-600">
        Severity: <strong>{admission.severity}</strong>
      </p>

      <p className="text-sm text-gray-600">
        Baseline Pain Score:{" "}
        <strong>{admission.baselinePainScore}/10</strong>
      </p>

      {admission.painLocations?.length > 0 && (
        <p className="text-sm text-gray-600">
          Pain Locations: {admission.painLocations.join(", ")}
        </p>
      )}

      {/* Safety flags */}
      <div className="flex gap-3 text-xs text-red-600">
        {admission.safetyFlags?.renalImpairment && <span>Renal Impairment</span>}
        {admission.safetyFlags?.nsaidAllergy && <span>NSAID Allergy</span>}
        {admission.safetyFlags?.opioidReaction && <span>Opioid Reaction</span>}
      </div>

      <div className="text-xs text-gray-500">
        Admitted on {new Date(admission.createdAt).toLocaleString()}
      </div>

      {/* -----------------------------
          Medications Section
      ------------------------------ */}
      <div className="pt-3 space-y-2">
        <h4 className="text-sm font-semibold text-slate-700">
          Medications
        </h4>

        {medications.length === 0 ? (
          <p className="text-sm text-gray-500">
            No medications prescribed.
          </p>
        ) : (
          medications.map(med => (
            <MedicationOrderCard
              key={med._id}
              medication={med}
              onAdministerSuccess={fetchMedications}
            />
          ))
        )}
      </div>

      {/* Actions */}
      {admission.status === "Active" && (
        <div className="flex gap-3 pt-3">
          <button
            onClick={() => setShowMedicationModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm"
          >
            Add Medication
          </button>

          <button
            onClick={handleDischarge}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 text-sm"
          >
            Discharge Patient
          </button>
        </div>
      )}

      {/* Medication Modal */}
      {showMedicationModal && (
        <MedicationOrderModal
          admissionId={admission._id}
          onClose={() => setShowMedicationModal(false)}
          onSuccess={() => {
            setShowMedicationModal(false);
            fetchMedications(); // 🔥 refresh meds instantly
          }}
        />
      )}
    </div>
  );
}

export default AdmissionInfoCard;
