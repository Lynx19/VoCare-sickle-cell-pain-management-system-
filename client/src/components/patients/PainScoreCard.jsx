export default function PainScoreCard({
  currentPainScore,
  currentPainScoreAt,
  currentPainScoreScale,
  currentPainScoreRecordedByRole,
  currentPainScoreRecordedByName,
  onUpdatePainScore,
  updateDisabled,
  updateDisabledReason
}) {
  const painScoreLabel =
    typeof currentPainScore === "number" ? currentPainScore : "Not recorded";
  const painScoreTime = currentPainScoreAt
    ? new Date(currentPainScoreAt).toLocaleString()
    : "Not recorded";
  const painScoreScale = currentPainScoreScale || "Not recorded";
  const recordedByRole = currentPainScoreRecordedByRole || "Not recorded";
  const recordedByName = currentPainScoreRecordedByName || "Not recorded";

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <div className="flex items-start justify-between mb-4">
        <h2 className="text-xl font-semibold">
          Pain Score
        </h2>
        <button
          type="button"
          onClick={onUpdatePainScore}
          disabled={updateDisabled}
          className={`px-4 py-2 rounded-lg text-sm text-white ${
            updateDisabled
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
          title={updateDisabledReason}
        >
          Update Pain Score
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-gray-500">Current Pain Score</p>
          <p className="font-medium">{painScoreLabel}</p>
        </div>

        <div>
          <p className="text-gray-500">Pain Score Time</p>
          <p className="font-medium">{painScoreTime}</p>
        </div>

        <div>
          <p className="text-gray-500">Scale</p>
          <p className="font-medium">{painScoreScale}</p>
        </div>

        <div>
          <p className="text-gray-500">Recorded By</p>
          <p className="font-medium">
            {recordedByRole} {recordedByName !== "Not recorded" ? `- ${recordedByName}` : ""}
          </p>
        </div>
      </div>
    </div>
  );
}
