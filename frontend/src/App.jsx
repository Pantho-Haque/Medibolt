import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { observer } from "mobx-react-lite";
import { useStores } from "./stores/StoreContext.jsx";
import { ProtectedRoute, PublicRoute } from "./middleware/AuthMiddleware.jsx";

// Import shared components
import Notification from "./components/ui/Notification";

// Import pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Doctors from "./pages/Doctors.jsx";
import Hospitals from "./pages/Hospitals.jsx";
import PatientRoutes from "./pages/patient/index";
import DoctorDashboard from "./pages/doctor/Dashboard";
import HospitalDashboard from "./pages/hospital/Dashboard";
import NotFound from "./pages/NotFound";

const App = observer(() => {
  const { uiStore } = useStores();

  return (
    <div className={`min-h-screen ${uiStore.theme === "dark" ? "dark" : ""}`}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Global notification component */}
        <Notification />

        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/doctors/:id" element={<Doctors />} />
          <Route path="/hospitals" element={<Hospitals />} />
          <Route path="/hospitals/:id" element={<Hospitals />} />
          <Route path="/patient/*" element={<ProtectedRoute requiredRole="patient"><PatientRoutes /></ProtectedRoute>} />
          <Route path="/doctor/*" element={<ProtectedRoute requiredRole="doctor"><DoctorDashboard /></ProtectedRoute>} />
          <Route path="/hospital/*" element={<ProtectedRoute requiredRole="hospital"><HospitalDashboard /></ProtectedRoute>} />
          <Route path="/" element={ <Navigate to="/dashboard" replace /> } />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  );
});

export default App;