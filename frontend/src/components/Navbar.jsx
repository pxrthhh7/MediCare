import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Stethoscope, Menu, X } from "lucide-react";
import { UserCircle } from "lucide-react";
import Cookies from "js-cookie";
import axios from "axios";


const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // ROLE: null | user | admin | doctor
  const [role, setRole] = useState(null);

  // Auto-detect role on route change
  useEffect(() => {
    const userToken = Cookies.get("token");
    const doctorToken = Cookies.get("doctorToken");

    // 1️⃣ CHECK DOCTOR LOGIN FIRST
    if (doctorToken) {
      axios
        .post("http://localhost:5000/doctor/doctor-auto-login", {
          token: doctorToken,
        })
        .then((res) => {
          if (res.data.loggedIn) {
            setRole("doctor");
          } else {
            setRole(null);
          }
        });
      return;
    }

    // 2️⃣ CHECK USER / ADMIN LOGIN
    if (userToken) {
      axios
        .post("http://localhost:5000/auth/auto-login", { token: userToken })
        .then((res) => {
          if (res.data.loggedIn) {
            setRole(res.data.isAdmin ? "admin" : "user");
          } else {
            setRole(null);
          }
        });
    } else {
      setRole(null);
    }
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-white/70 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="p-2 bg-[#10b5cb] rounded-xl group-hover:scale-110 transition-transform">
            <Stethoscope className="h-6 w-6 text-white" />
          </div>
          <span className="text-lg font-bold bg-gradient-to-r from-[#0d93a5] to-[#f2805a] bg-clip-text text-transparent">
            MediCare
          </span>
        </Link>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex space-x-8 font-medium text-sm">
          <li>
            <Link
              to="/"
              className={`${isActive("/") ? "text-[#10b5cb]" : "text-gray-400 hover:text-[#10b5cb]"} duration-200`}
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="/doctors"
              className={`${isActive("/find-doctor") ? "text-[#10b5cb]" : "text-gray-400 hover:text-[#10b5cb]"} duration-200`}
            >
              Find Doctor
            </Link>
          </li>

          <li>
            <Link
              to="/about"
              className={`${isActive("/about") ? "text-[#10b5cb]" : "text-gray-400 hover:text-[#10b5cb]"} duration-200`}
            >
              About
            </Link>
          </li>
        </ul>

        {/* RIGHT BUTTONS (DESKTOP) */}
        <div className="hidden md:flex items-center gap-4">

          {/* APPLY AS DOCTOR */}
          <Link
            to="/apply-doctor"
            className="px-5 py-2 rounded-lg text-[#10b5cb] font-semibold border border-[#10b5cb] hover:bg-[#10b5cb] hover:text-white duration-200 text-sm"
          >
            Apply as Doctor
          </Link>

          {/* ADMIN DASHBOARD */}
          {role === "admin" && (
            <Link
              to="/super-admin"
              className="px-5 py-2 rounded-lg text-white font-semibold bg-[#10b5cb] hover:bg-[#0da7bb] duration-200 text-sm"
            >
              Admin Dashboard
            </Link>
          )}

          {/* USER DASHBOARD */}
          {role === "user" && (
            <Link
              to="/user-dash"
              className="flex items-center justify-center w-10 h-10 rounded-full
               bg-[#10b5cb]/10 hover:bg-[#10b5cb]/20 transition"
              title="Profile"
            >
              <UserCircle className="w-6 h-6 text-[#10b5cb]" />
            </Link>
          )}

          {/* DOCTOR DASHBOARD */}
          {role === "doctor" && (
            <Link
              to="/doctor-dashboard"
              className="px-5 py-2 rounded-lg text-white font-semibold bg-[#10b5cb] hover:bg-[#0da7bb] duration-200 text-sm"
            >
              Doctor Dashboard
            </Link>
          )}

          {/* LOGIN BUTTON (HIDE IF ANY ROLE) */}
          {!role && (
            <Link
              to="/login"
              className="px-5 py-2 rounded-lg text-white font-semibold bg-[#10b5cb] hover:bg-[#0da7bb] duration-200 text-sm"
            >
              Login
            </Link>
          )}
        </div>

        {/* MOBILE RIGHT ACTIONS */}
        <div className="md:hidden flex items-center gap-3">

          {/* USER PROFILE ICON (only if logged in as user) */}
          {role === "user" && (
            <Link
              to="/user-dash"
              className="flex items-center justify-center w-10 h-10 rounded-full
        bg-[#10b5cb]/10 hover:bg-[#10b5cb]/20 transition"
              title="Profile"
            >
              <UserCircle className="w-6 h-6 text-[#10b5cb]" />
            </Link>
          )}

          {/* HAMBURGER MENU */}
          <button
            className="text-gray-500"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
          </button>

        </div>

      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-white/70 backdrop-blur-md shadow-lg px-6 pb-4 space-y-4">

          <Link to="/" className={`${isActive("/") ? "text-[#10b5cb]" : "text-gray-400"} block text-base`}>
            Home
          </Link>

          <Link to="/doctors" className={`${isActive("/find-doctor") ? "text-[#10b5cb]" : "text-gray-400"} block text-base`}>
            Find Doctor
          </Link>

          <Link to="/about" className={`${isActive("/about") ? "text-[#10b5cb]" : "text-gray-400"} block text-base`}>
            About
          </Link>

          {/* APPLY AS DOCTOR */}
          <Link
            to="/apply-doctor"
            className="block text-center py-2 rounded-lg text-[#10b5cb] font-semibold border border-[#10b5cb] hover:bg-[#10b5cb] hover:text-white duration-200 text-base"
          >
            Apply as Doctor
          </Link>

          {/* USER DASHBOARD */}
          {/* {role === "user" && (
            <Link to="/user-dash" className="block text-center py-2 rounded-lg bg-[#10b5cb] text-white font-semibold">
              User Dashboard
            </Link>
          )} */}

          {/* ADMIN DASHBOARD */}
          {role === "admin" && (
            <Link to="/super-admin" className="block text-center py-2 rounded-lg bg-[#10b5cb] text-white font-semibold">
              Admin Dashboard
            </Link>
          )}

          {/* DOCTOR DASHBOARD */}
          {role === "doctor" && (
            <Link to="/doctor-dashboard" className="block text-center py-2 rounded-lg bg-[#10b5cb] text-white font-semibold">
              Doctor Dashboard
            </Link>
          )}

          {/* LOGIN (HIDE IF ANY ROLE) */}
          {!role && (
            <Link
              to="/login"
              className="block text-center py-2 rounded-lg bg-[#10b5cb] text-white font-semibold"
            >
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
