import { useState } from "react";
import api from "../../api/axios";

function AdmitPatientModal({ patientId, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    doctorName: "",
    diagnosis: "",
    severity: "",
    baselinePainScore: "",
    painLocations: "",
    safetyFlags: {
      renalImpairment: false,
      nsaidAllergy: false,
      opioidReaction: false
    }
  });

  const handleChange = (e) => {
    // eslint-disable-next-line no-unused-vars
    const { name, value, type, checked } = e.target;

    if (name.startsWith("safetyFlags.")) {
      const key = name.split(".")[1];
      setFormData(prev => ({
        ...prev,
        safetyFlags: {
          ...prev.safetyFlags,
          [key]: checked
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/admissions", {
        patientId,
        doctorName: formData.doctorName,
        diagnosis: formData.diagnosis || undefined,
        severity: formData.severity,
        baselinePainScore: Number(formData.baselinePainScore),
        painLocations: formData.painLocations
          ? formData.painLocations.split(",").map(p => p.trim())
          : [],
        safetyFlags: formData.safetyFlags
      });

      onSuccess?.();
      onClose();
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      alert("Error admitting patient");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>

        <h2 className="text-xl font-bold mb-4">Admit Patient</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Doctor name */}
          <input
            name="doctorName"
            placeholder="Doctor's Full Name"
            value={formData.doctorName}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />

          {/* Diagnosis */}
          <input
            name="diagnosis"
            placeholder="Diagnosis (optional)"
            value={formData.diagnosis}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          {/* Severity */}
          <select
            name="severity"
            value={formData.severity}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          >
            <option value="">Select Severity</option>
            <option value="Mild">Mild</option>
            <option value="Moderate">Moderate</option>
            <option value="Severe">Severe</option>
          </select>

          {/* Pain score */}
          <input
            name="baselinePainScore"
            type="number"
            min="0"
            max="10"
            placeholder="Baseline Pain Score (0–10)"
            value={formData.baselinePainScore}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />

          {/* Pain locations */}
          <input
            name="painLocations"
            placeholder="Pain locations (comma separated)"
            value={formData.painLocations}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          {/* Safety flags */}
          <div className="border rounded p-3">
            <p className="text-sm font-semibold mb-2">Safety Flags</p>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="safetyFlags.renalImpairment"
                checked={formData.safetyFlags.renalImpairment}
                onChange={handleChange}
              />
              Renal Impairment
            </label>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="safetyFlags.nsaidAllergy"
                checked={formData.safetyFlags.nsaidAllergy}
                onChange={handleChange}
              />
              NSAID Allergy
            </label>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="safetyFlags.opioidReaction"
                checked={formData.safetyFlags.opioidReaction}
                onChange={handleChange}
              />
              Opioid Reaction
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
          >
            Admit Patient
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdmitPatientModal;
