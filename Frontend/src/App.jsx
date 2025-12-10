import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UsersLogin, UsersRegister } from "./Pages/index";
import ProtectedRoute from "./Routes/ProtectedRoute";
import RoleBasedRoute from "./Routes/RoleBasedRoute";
import {
  Home,
  PatientDashboard,
  DoctorDashboard,
  AdminDashboard,
} from "./components/index";
import Navbar from "./Pages/Navbar";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<UsersRegister />} />
        <Route path="/login" element={<UsersLogin />} />

        {/* PATIENT DASHBOARD => Accessible by Patient, Doctor, Admin */}
        <Route
          path="/patient"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={["Patient", "Doctor", "Admin"]}>
                <PatientDashboard />
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />

        {/* DOCTOR DASHBOARD => Accessible by Doctor, Admin */}
        <Route
          path="/doctor"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={["Doctor", "Admin"]}>
                <DoctorDashboard />
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />

        {/* ADMIN DASHBOARD => Accessible only by Admin */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={["Admin"]}>
                <AdminDashboard />
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
