import api from "./axios";

export const updateAdmissionStatus = (admissionId, status) => {
  return api.patch(`/admissions/${admissionId}/status`, { status });
};
