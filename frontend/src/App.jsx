import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ApplyDoctor from "./pages/ApplyDoctor";
import SuperAdmin from "./pages/SuperAdmin";
import UserDash from "./pages/UserDash";
import ForgotPassword from "./pages/ForgotPassword";
import VerifyOtp from "./pages/VerifyOtp";
import ResetPassword from "./pages/ResetPassword";
import Doctors from "./pages/Doctors";
import DoctorLogin from "./pages/DoctorLogin";
import DoctorDashbord from "./pages/DoctorDashbord";
import DoctorForgotPassword from "./pages/DoctorForgotPassword";
import DoctorVerifyOtp from "./pages/DoctorVerifyOtp";
import DoctorResetPassword from "./pages/DoctorResetPassword";
import BookAppointment from "./pages/BookAppointment";
import About from "./pages/About";
import ScrollToTop from "./components/ScrollToTop";
import ProtectedRoute from "./routes/ProtectedRoute";

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ToastContainer position="top-center" autoClose={2000} />

      <Routes>
        {/* 🌍 PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/doctors" element={<Doctors />} />

        {/* 👨‍⚕️ DOCTOR AUTH ROUTES */}
        <Route path="/doctor-login" element={<DoctorLogin />} />
        <Route path="/doctor-forgot-password" element={<DoctorForgotPassword />} />
        <Route path="/doctor-verify-otp" element={<DoctorVerifyOtp />} />
        <Route path="/doctor-reset-password" element={<DoctorResetPassword />} />

        {/* 👨‍⚕️ DOCTOR PROTECTED */}
        <Route
          path="/doctor-dashboard"
          element={
            <ProtectedRoute allowedRoles={["doctor"]}>
              <DoctorDashbord />
            </ProtectedRoute>
          }
        />

        {/* 👤 USER PROTECTED */}
        <Route
          path="/user-dash"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <UserDash />
            </ProtectedRoute>
          }
        />


        {/* 👑 ADMIN PROTECTED */}
        <Route
          path="/super-admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <SuperAdmin />
            </ProtectedRoute>
          }
        />

        <Route path="/book/:id" element={<BookAppointment />} />
        <Route path="/apply-doctor" element={<ApplyDoctor />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
