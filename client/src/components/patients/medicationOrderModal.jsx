import { useState } from "react";
import api from "../../api/axios";

function MedicationOrderModal({ admissionId, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    medicationName: "",
    dose: "",
    route: "",
    frequencyValue: "",
    frequencyUnit: "",
    startTime: "",
    prescribedBy: ""
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const calculateNextDueTime = () => {
    const start = formData.startTime
      ? new Date(formData.startTime)
      : new Date();

    const multiplier =
      formData.frequencyUnit === "Days"
        ? 24 * 60 * 60 * 1000
        : 60 * 60 * 1000;

    return new Date(
      start.getTime() + Number(formData.frequencyValue) * multiplier
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/medications", {
        admissionId,
        medicationName: formData.medicationName,
        dose: formData.dose,
        route: formData.route,
        frequencyValue: Number(formData.frequencyValue),
        frequencyUnit: formData.frequencyUnit,
        startTime: formData.startTime || undefined,
        nextDueTime: calculateNextDueTime(),
        prescribedBy: formData.prescribedBy || "Doctor"
      });

      onSuccess?.();
      onClose();
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      alert("Error creating medication order");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6 relative">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
        >
          X
        </button>

        <h2 className="text-xl font-bold mb-4">
          Add Medication Order
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            name="medicationName"
            placeholder="Medication name"
            className="w-full border p-2 rounded"
            value={formData.medicationName}
            onChange={handleChange}
            required
          />

          <input
            name="dose"
            placeholder="Dose (e.g. 5mg, 1g)"
            className="w-full border p-2 rounded"
            value={formData.dose}
            onChange={handleChange}
            required
          />

          <select
            name="route"
            className="w-full border p-2 rounded"
            value={formData.route}
            onChange={handleChange}
            required
          >
            <option value="">Route</option>
            <option value="Oral">Oral</option>
            <option value="IV">IV</option>
            <option value="IM">IM</option>
            <option value="SC">SC</option>
          </select>

          <div className="flex gap-3">
            <input
              type="number"
              name="frequencyValue"
              placeholder="Frequency"
              className="w-full border p-2 rounded"
              value={formData.frequencyValue}
              onChange={handleChange}
              required
            />

            <select
              name="frequencyUnit"
              className="w-full border p-2 rounded"
              value={formData.frequencyUnit}
              onChange={handleChange}
              required
            >
              <option value="">Unit</option>
              <option value="Hours">Hours</option>
              <option value="Days">Days</option>
            </select>
          </div>

          <input
            type="datetime-local"
            name="startTime"
            className="w-full border p-2 rounded"
            value={formData.startTime}
            onChange={handleChange}
          />

          <input
            name="prescribedBy"
            placeholder="Prescribing doctor"
            className="w-full border p-2 rounded"
            value={formData.prescribedBy}
            onChange={handleChange}
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Add Medication
          </button>
        </form>
      </div>
    </div>
  );
}

export default MedicationOrderModal;

