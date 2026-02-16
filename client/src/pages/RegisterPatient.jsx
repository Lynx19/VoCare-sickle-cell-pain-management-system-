import { useState } from "react";
import api from "../api/axios";

function RegisterPatient() {
  const [formData, setFormData] = useState({
    fullName: "",
    hospitalNumber: "",
    age: "",
    sex: "",
    weight: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/patients", {
        fullName: formData.fullName,
        hospitalNumber: formData.hospitalNumber,
        age: Number(formData.age),
        sex: formData.sex,
        weight: Number(formData.weight)
      });

      alert("Patient registered successfully");

      setFormData({
        fullName: "",
        hospitalNumber: "",
        age: "",
        sex: "",
        weight: ""
      });
    } catch (error) {
      alert("Error registering patient");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-md p-6 rounded-xl shadow"
      >
        <h2 className="text-xl font-semibold text-slate-800 mb-6">
          Register Patient
        </h2>

        {/* Full Name */}
        <input
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-2 mb-4 focus:ring-2 focus:ring-blue-500 outline-none"
          required
        />

        {/* Hospital Number */}
        <input
          name="hospitalNumber"
          placeholder="Hospital Number"
          value={formData.hospitalNumber}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-2 mb-4 focus:ring-2 focus:ring-blue-500 outline-none"
          required
        />

        {/* Age & Sex */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input
            name="age"
            type="number"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />

          <select
            name="sex"
            value={formData.sex}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            required
          >
            <option value="">Sex</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

        {/* Weight */}
        <input
          name="weight"
          type="number"
          placeholder="Weight (kg)"
          value={formData.weight}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-2 mb-6 focus:ring-2 focus:ring-blue-500 outline-none"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Register Patient
        </button>
      </form>
    </div>
  );
}

export default RegisterPatient;
