import React, { useState } from "react";
import {
  CalendarCheck,
  User,
  Users,
  Settings,
  LogOut,
  ArrowLeft,
  Stethoscope,
  ClipboardList,
  Menu,
  X,
} from "lucide-react";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import DoctorAppointments from "../components/DoctorAppointments";
import DoctorProfile from "../components/DoctorProfile";
import DoctorOverview from "../components/DoctorOverview";

const DoctorDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [openSidebar, setOpenSidebar] = useState(false);

  const navigate = useNavigate();
  const doctorId = Cookies.get("doctorId");

  const handleLogout = () => {
    Cookies.remove("doctorToken");
    Cookies.remove("doctorId");
    navigate("/doctor-login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-[#f8fafa] to-[#10b5cb]/10 flex relative">

      {/* 🌟 MOBILE TOP BAR */}
      <div className="lg:hidden w-full fixed top-0 left-0 z-40 bg-white shadow-lg flex items-center justify-between px-5 py-4">
        <h1 className="text-xl font-bold bg-gradient-to-r from-[#10b5cb] to-[#f2805a] bg-clip-text text-transparent">
          Doctor Panel
        </h1>

        <button
          onClick={() => setOpenSidebar(true)}
          className="p-2 bg-gray-100 rounded-lg"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {/* 🌟 DARK OVERLAY */}
      {openSidebar && (
        <div
          onClick={() => setOpenSidebar(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-[1px] z-40 lg:hidden"
        />
      )}

      {/* 🌟 CLOSE BUTTON OUTSIDE SIDEBAR */}
      {openSidebar && (
        <button
          onClick={() => setOpenSidebar(false)}
          className="lg:hidden fixed top-5 right-[270px] z-[60] 
                     p-2 bg-white rounded-lg shadow-md active:scale-95"
        >
          <X className="h-6 w-6" />
        </button>
      )}

      {/* 🌟 SIDEBAR */}
      <div
        className={`
          fixed top-0 
          lg:left-0 lg:right-auto     /* DESKTOP = LEFT */
          right-0                     /* MOBILE = RIGHT */
          z-50 h-full 
          bg-white shadow-xl border-r border-gray-200 
          p-6 flex flex-col justify-between 
          w-64 transform transition-transform duration-300

          /* MOBILE SLIDE FROM RIGHT */
          ${openSidebar ? "translate-x-0" : "translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Logo */}
        <div className="mt-10 lg:mt-0">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2 bg-[#10b5cb] rounded-xl">
              <Stethoscope className="text-white h-7 w-7" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-[#10b5cb] to-[#f2805a] bg-clip-text text-transparent">
              Doctor Panel
            </h1>
          </div>

          {/* Sidebar Tabs */}
          <div className="space-y-2">
            <h2 className="text-sm font-semibold text-gray-500 mb-2">
              DOCTOR MENU
            </h2>

            {[
              { key: "overview", icon: CalendarCheck, label: "Dashboard" },
              { key: "appointments", icon: ClipboardList, label: "Appointments" },
              { key: "patients", icon: Users, label: "My Patients" },
              { key: "profile", icon: User, label: "Profile" },
              { key: "settings", icon: Settings, label: "Settings" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => {
                  setActiveTab(tab.key);
                  setOpenSidebar(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-left transition
                  ${activeTab === tab.key
                    ? "bg-[#10b5cb] text-white"
                    : "hover:bg-gray-100"
                  }
                `}
              >
                <tab.icon className="h-5 w-5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Buttons */}
        <div className="space-y-2 pb-4">
          <button
            onClick={() => navigate(-1)}
            className="w-full flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
          >
            <ArrowLeft className="h-5 w-5" />
            Go Back
          </button>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
          >
            <LogOut className="h-5 w-5" />
            Logout
          </button>
        </div>
      </div>

      {/* 🌟 MAIN CONTENT */}
      <div className="flex-1 p-6 lg:p-10 mt-16 lg:mt-0 overflow-y-auto lg:ml-64">
        {activeTab === "overview" && (
          <DoctorOverview doctorId={doctorId} />
        )}


        {activeTab === "appointments" && (
          <DoctorAppointments doctorId={doctorId} />
        )}

        {activeTab === "patients" && (
          <h2 className="text-3xl font-bold text-[#10b5cb]">Your Patients List</h2>
        )}

        {activeTab === "profile" && (
          <DoctorProfile doctorId={doctorId} />
        )}


        {activeTab === "settings" && (
          <h2 className="text-3xl font-bold text-[#10b5cb]">Dashboard Settings</h2>
        )}
      </div>
    </div>
  );
};

export default DoctorDashboard;
