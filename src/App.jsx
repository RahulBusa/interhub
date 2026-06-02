import { Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentDashboard from "./pages/StudentDashboard";
import AvailableInternships from "./pages/AvailableInternships";
import Profile from "./pages/Profile";
import ApplyInternship from "./pages/ApplyInternship";
import ApplicationTracking from "./pages/ApplicationTracking";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return (
    <Routes>

      {/* Landing Page */}
      <Route path="/" element={<LandingPage />} />

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Student Pages */}
      <Route path="/dashboard" element={<StudentDashboard />} />
      <Route path="/internships" element={<AvailableInternships />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/apply" element={<ApplyInternship />} />
      <Route path="/tracking" element={<ApplicationTracking />} />

      {/* Recruiter */}
      <Route
        path="/recruiter"
        element={<RecruiterDashboard />}
      />

      {/* Admin */}
      <Route
        path="/admin"
        element={<AdminDashboard />}
      />

      {/* 404 Page */}
      <Route
        path="*"
        element={
          <div className="min-h-screen flex items-center justify-center text-3xl font-bold">
            404 - Page Not Found
          </div>
        }
      />

    </Routes>
  );
}

export default App;