import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import RegisterPatient from "./pages/RegisterPatient";
import Patients from "./pages/patients";
import PatientProfile from "./pages/PatientProfile";
import Notifications from "./pages/Notifications";
// import AdmitPatient from "./pages/AdmitPatient";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Homepage → Dashboard */}
        <Route path="/" element={<Dashboard />} />

        {/* Patient routes */}
        <Route path="/patients/register" element={<RegisterPatient />} />
        {/* <Route path="/patients/admit" element={<AditPatient />} /> */}
        <Route path="/patients" element={<Patients />} />
        <Route path="/patients/:id" element={<PatientProfile />} />
        <Route path="/notifications" element={<Notifications />} />

        {/* Catch-all fallback (optional but recommended) */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
