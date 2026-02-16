import { useParams } from "react-router-dom";
import { useEffect, useState, useCallback } from "react";
import api from "../api/axios";
import DashboardLayout from "../components/layout/DashBoardLayout";
import PatientInfoCard from "../components/patients/PatientInfoCard";
import PainScoreCard from "../components/patients/PainScoreCard";
import AdmitPatientModal from "../components/patients/AdmitPatientModal";
import AdmissionInfoCard from "../components/patients/admissionInfoCard";

export default function PatientProfile() {
  const { id } = useParams();

  const [patient, setPatient] = useState(null);
  const [admissions, setAdmissions] = useState([]);
  const [showAdmitModal, setShowAdmitModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showPainScoreForm, setShowPainScoreForm] = useState(false);
  const [painScoreForm, setPainScoreForm] = useState({
    score: "",
    scale: "NRS",
    recordedByRole: "Nurse",
    recordedByName: ""
  });
  const [savingPainScore, setSavingPainScore] = useState(false);
  const [painScoreError, setPainScoreError] = useState("");

  // Fetch patient + admissions
  const fetchPatientData = useCallback(async () => {
    try {
      setLoading(true);

      const [patientRes, admissionsRes] = await Promise.all([
        api.get(`/patients/${id}`),
        api.get(`/admissions/patient/${id}`)
      ]);

      setPatient(patientRes.data);
      setAdmissions(admissionsRes.data);
    } catch (error) {
      console.error("Error fetching patient profile:", error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchPatientData();
  }, [fetchPatientData]);

  if (loading) {
    return (
      <DashboardLayout>
        <p>Loading patient...</p>
      </DashboardLayout>
    );
  }

  if (!patient) {
    return (
      <DashboardLayout>
        <p className="text-red-600">Patient not found.</p>
      </DashboardLayout>
    );
  }

  // Check if patient has an active admission
  const hasActiveAdmission = admissions.some(
    admission => admission.status === "Active"
  );
  const activeAdmission = admissions.find(
    admission => admission.status === "Active"
  );
  const currentPainScore = activeAdmission?.currentPainScore ?? null;
  const currentPainScoreAt = activeAdmission?.currentPainScoreAt ?? null;
  const currentPainScoreScale = activeAdmission?.currentPainScoreScale ?? null;
  const currentPainScoreRecordedByRole =
    activeAdmission?.currentPainScoreRecordedByRole ?? null;
  const currentPainScoreRecordedByName =
    activeAdmission?.currentPainScoreRecordedByName ?? null;

  const handlePainScoreChange = (field) => (event) => {
    setPainScoreForm(prev => ({
      ...prev,
      [field]: event.target.value
    }));
  };

  const handleSavePainScore = async () => {
    if (!activeAdmission) {
      setPainScoreError("No active admission available for pain scoring.");
      return;
    }

    const scoreValue = Number(painScoreForm.score);
    if (!Number.isFinite(scoreValue) || scoreValue < 0 || scoreValue > 10) {
      setPainScoreError("Please enter a pain score between 0 and 10.");
      return;
    }

    try {
      setSavingPainScore(true);
      setPainScoreError("");

      await api.post("/pain-scores", {
        admissionId: activeAdmission._id,
        score: scoreValue,
        scale: painScoreForm.scale,
        recordedByRole: painScoreForm.recordedByRole,
        recordedByName: painScoreForm.recordedByName.trim() || undefined
      });

      setShowPainScoreForm(false);
      setPainScoreForm(prev => ({
        ...prev,
        score: "",
        recordedByName: ""
      }));
      await fetchPatientData();
    } catch (error) {
      console.error("Failed to save pain score:", error);
      setPainScoreError("Failed to save pain score. Please try again.");
    } finally {
      setSavingPainScore(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Patient Info */}
        <PatientInfoCard
          patient={patient}
        />

        {/* Admit Button */}
        <button
          onClick={() => setShowAdmitModal(true)}
          disabled={hasActiveAdmission}
          className={`px-6 py-2 rounded-lg text-white ${
            hasActiveAdmission
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {hasActiveAdmission ? "Patient Already Admitted" : "Admit Patient"}
        </button>

        {/* Admissions */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-800">
            Admissions
          </h2>

          {admissions.length === 0 ? (
            <p className="text-gray-500">No admissions recorded.</p>
          ) : (
            admissions.map(admission => (
              <AdmissionInfoCard
                key={admission._id}
                admission={admission}
                onStatusUpdate={fetchPatientData}
              />
            ))
          )}
        </div>

        <PainScoreCard
          currentPainScore={currentPainScore}
          currentPainScoreAt={currentPainScoreAt}
          currentPainScoreScale={currentPainScoreScale}
          currentPainScoreRecordedByRole={currentPainScoreRecordedByRole}
          currentPainScoreRecordedByName={currentPainScoreRecordedByName}
          onUpdatePainScore={() => {
            setPainScoreError("");
            setShowPainScoreForm(prev => !prev);
          }}
          updateDisabled={!activeAdmission}
          updateDisabledReason={
            activeAdmission ? "" : "Patient has no active admission"
          }
        />

        {showPainScoreForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => setShowPainScoreForm(false)}
              aria-hidden="true"
            />
            <div className="relative bg-white rounded-xl shadow-lg p-6 w-full max-w-xl space-y-4">
              <div className="flex items-start justify-between">
                <h3 className="text-lg font-semibold text-slate-800">
                  Record Pain Score
                </h3>
                <button
                  type="button"
                  onClick={() => setShowPainScoreForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                  aria-label="Close pain score form"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <label className="space-y-1">
                  <span className="text-gray-500">Pain Score (0-10)</span>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    value={painScoreForm.score}
                    onChange={handlePainScoreChange("score")}
                    className="w-full rounded-md border border-gray-300 px-3 py-2"
                  />
                </label>

                <label className="space-y-1">
                  <span className="text-gray-500">Scale</span>
                  <select
                    value={painScoreForm.scale}
                    onChange={handlePainScoreChange("scale")}
                    className="w-full rounded-md border border-gray-300 px-3 py-2"
                  >
                    <option value="NRS">NRS</option>
                    <option value="FLACC">FLACC</option>
                    <option value="Wong-Baker">Wong-Baker</option>
                  </select>
                </label>

                <label className="space-y-1">
                  <span className="text-gray-500">Recorded By Role</span>
                  <select
                    value={painScoreForm.recordedByRole}
                    onChange={handlePainScoreChange("recordedByRole")}
                    className="w-full rounded-md border border-gray-300 px-3 py-2"
                  >
                    <option value="Doctor">Doctor</option>
                    <option value="Nurse">Nurse</option>
                  </select>
                </label>

                <label className="space-y-1">
                  <span className="text-gray-500">Recorded By Name (optional)</span>
                  <input
                    type="text"
                    value={painScoreForm.recordedByName}
                    onChange={handlePainScoreChange("recordedByName")}
                    className="w-full rounded-md border border-gray-300 px-3 py-2"
                  />
                </label>
              </div>

              {painScoreError && (
                <p className="text-sm text-red-600">{painScoreError}</p>
              )}

              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowPainScoreForm(false)}
                  className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSavePainScore}
                  disabled={savingPainScore}
                  className={`px-5 py-2 rounded-lg text-white ${
                    savingPainScore
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700"
                  }`}
                >
                  {savingPainScore ? "Saving..." : "Save Pain Score"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Admit Modal */}
        {showAdmitModal && (
          <AdmitPatientModal
            patientId={patient._id}
            onClose={() => setShowAdmitModal(false)}
            onSuccess={fetchPatientData}
          />
        )}
      </div>
    </DashboardLayout>
  );
}
