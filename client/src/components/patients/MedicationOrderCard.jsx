import { useState } from "react";
import api from "../../api/axios";

function MedicationOrderCard({ medication, onAdministerSuccess }) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAdminister = async () => {
    if (isSubmitting) return;

    const administeredByName = window.prompt(
      "Administered by (name):",
      "Nurse"
    );

    if (administeredByName === null) return;

    try {
      setIsSubmitting(true);
      await api.post("/administer", {
        medicationOrderId: medication._id,
        administeredByName: administeredByName.trim() || "Nurse"
      });
      onAdministerSuccess?.();
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      alert("Failed to record administration");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="border rounded-lg p-4 bg-slate-50 space-y-1">
      <div className="flex justify-between">
        <p className="font-semibold text-slate-800">
          {medication.medicationName}
        </p>
        <span className="text-xs text-blue-600">
          {medication.route}
        </span>
      </div>

      <p className="text-sm text-gray-600">
        Dose: <strong>{medication.dose}</strong>
      </p>

      <p className="text-sm text-gray-600">
        Frequency: Every{" "}
        <strong>
          {medication.frequencyValue} {medication.frequencyUnit}
        </strong>
      </p>

      <p className="text-sm text-gray-600">
        Prescribed by:{" "}
        <strong className="text-slate-700">
          {medication.prescribedBy || "Doctor"}
        </strong>
      </p>

      <p className="text-sm text-gray-600">
        Next Due:{" "}
        <strong>
          {new Date(medication.nextDueTime).toLocaleString()}
        </strong>
      </p>

      <button
        type="button"
        onClick={handleAdminister}
        disabled={isSubmitting}
        className={`mt-2 w-full rounded text-sm py-2 ${
          isSubmitting
            ? "bg-gray-300 text-gray-600 cursor-not-allowed"
            : "bg-emerald-600 text-white hover:bg-emerald-700"
        }`}
      >
        {isSubmitting ? "Recording..." : "Administer"}
      </button>
    </div>
  );
}

export default MedicationOrderCard;
