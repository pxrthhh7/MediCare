import React, { useState } from "react";
import {
  Stethoscope,
  CalendarCheck,
  UserCheck,
  Users,
  LogOut,
  ArrowLeft,
  Menu,
  X,
} from "lucide-react";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

import ManageDoctoreAdmin from "../components/ManageDoctoreAdmin";
import AdminAllAppointments from "../components/AdminAllAppointments";
import ManageDoctors from "../components/ManageDoctors";
import SuperAdminOverview from "../components/SuperAdminOverview";
import ManageUsers from "../components/ManageUsers";

const SuperAdmin = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [openSidebar, setOpenSidebar] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    Cookies.remove("token");
    localStorage.removeItem("role")
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-[#f8fafa] to-[#10b5cb]/10 flex relative">

      {/* 🌟 MOBILE TOP BAR */}
      <div className="lg:hidden w-full fixed top-0 left-0 z-40 bg-white shadow-lg flex items-center justify-between px-5 py-4">
        <h1 className="text-xl font-bold bg-gradient-to-r from-[#10b5cb] to-[#f2805a] bg-clip-text text-transparent">
          MediCare Admin
        </h1>

        <button
          onClick={() => setOpenSidebar(true)}
          className="p-2 bg-gray-100 rounded-lg"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {/* 🌟 CLICK-OUTSIDE OVERLAY (Mobile Only) */}
      {openSidebar && (
        <div
          onClick={() => setOpenSidebar(false)}
          className="fixed inset-0 bg-black/40 bg-black/40 backdrop-blur-[1px] z-40 lg:hidden"
        />
      )}

      {/* Floating Close Button Outside Sidebar */}
      {openSidebar && (
        <button
          onClick={() => setOpenSidebar(false)}
          className="lg:hidden fixed top-5 right-[270px] z-[60] p-2 bg-white rounded-lg shadow-md active:scale-95"
        >
          <X className="h-6 w-6" />
        </button>
      )}

      {/* 🌟 RIGHT-SIDE SIDEBAR (Mobile drawer + Desktop static) */}
      <div className={`
    fixed lg:fixed top-0 right-0 lg:left-0 lg:right-auto 
    z-50 h-full lg:h-screen bg-white shadow-xl border-l lg:border-r border-gray-200 
    p-6 flex flex-col justify-between transform transition-transform duration-300 
    ${openSidebar ? "translate-x-0" : "translate-x-full lg:translate-x-0"}
    w-64
  `}
      >

        {/* Logo Section */}
        <div className="mt-10 lg:mt-0">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2 bg-[#10b5cb] rounded-xl">
              <Stethoscope className="text-white h-7 w-7" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-[#10b5cb] to-[#f2805a] bg-clip-text text-transparent">
              MediCare Admin
            </h1>
          </div>

          {/* Menu Tabs */}
          <div className="space-y-2">
            <h2 className="text-sm font-semibold text-gray-500 mb-2">ADMIN MENU</h2>

            {[
              { key: "overview", icon: CalendarCheck, label: "Overview" },
              { key: "doctorRequests", icon: UserCheck, label: "Doctor Requests" },
              { key: "manageDoctors", icon: Users, label: "Manage Doctors" },
              { key: "manageUsers", icon: Users, label: "Manage Users" },
              { key: "appointments", icon: CalendarCheck, label: "All Appointments" },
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

        {activeTab === "overview" && <SuperAdminOverview />}
        {activeTab === "doctorRequests" && <ManageDoctoreAdmin />}
        {activeTab === "manageDoctors" && <ManageDoctors />}
        {activeTab === "manageUsers" && <ManageUsers />}
        {activeTab === "appointments" && <AdminAllAppointments />}

      </div>
    </div>
  );
};

export default SuperAdmin;
