import React, { useState } from "react";
import { Stethoscope, User, Mail, Lock, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const Signup = () => {
  const navigate = useNavigate();

  const [userInfo, setUserInfo] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔒 Password match check
    if (userInfo.password !== userInfo.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/auth/signup",
        userInfo
      );

      // ❌ Signup failed
      if (!res.data.success) {
        toast.error(res.data.message || "Signup failed");
        return;
      }

      // ✅ Signup success
      toast.success(res.data.message || "Account created successfully");

      // Optional: redirect to login after short delay
      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {
      console.log(error);
      toast.error("Server error. Please try again.");
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 items-center py-10 px-4">

      {/* LEFT SIDE — Branding */}
      <div className="hidden lg:block space-y-6">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group mb-8">
          <div className="p-3 bg-[#10b5cb] rounded-xl group-hover:scale-110 transition-transform">
            <Stethoscope className="h-8 w-8 text-white" />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-[#10b5cb] to-[#f2805a] bg-clip-text text-transparent">
            MediCare
          </span>
        </Link>

        {/* Heading */}
        <h1 className="text-5xl font-bold leading-tight">
          Start Your Journey to
          <span className="block bg-gradient-to-r from-[#10b5cb] to-[#f2805a] bg-clip-text text-transparent">
            Better Health
          </span>
        </h1>

        <p className="text-lg text-gray-500">
          Join thousands of patients who trust MediCare for their healthcare needs.
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 pt-8">

          <div className="rounded-lg border bg-white shadow-sm p-4 text-center">
            <p className="text-2xl font-bold text-[#10b5cb]">500+</p>
            <p className="text-sm text-gray-500">Expert Doctors</p>
          </div>

          <div className="rounded-lg border bg-white shadow-sm p-4 text-center">
            <p className="text-2xl font-bold text-[#10b5cb]">50K+</p>
            <p className="text-sm text-gray-500">Happy Patients</p>
          </div>

          <div className="rounded-lg border bg-white shadow-sm p-4 text-center">
            <p className="text-2xl font-bold text-[#10b5cb]">100K+</p>
            <p className="text-sm text-gray-500">Appointments</p>
          </div>

          <div className="rounded-lg border bg-white shadow-sm p-4 text-center">
            <p className="text-2xl font-bold text-[#10b5cb]">98%</p>
            <p className="text-sm text-gray-500">Success Rate</p>
          </div>

        </div>
      </div>

      {/* RIGHT SIDE — Signup Card */}
      <div className="rounded-lg border bg-white text-gray-900 p-8 lg:p-10 shadow-xl">

        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Create Account</h2>
          <p className="text-gray-500">Fill in your details to get started</p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>

          {/* Name */}
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="name">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                required
                value={userInfo.name}
                onChange={(e) => setUserInfo({ ...userInfo, name: e.target.value })}
                type="text"
                id="name"
                placeholder="John Doe"
                className="w-full h-10 rounded-md border px-3 py-2 pl-10 focus:ring-2 focus:ring-[#10b5cb]"
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="email">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                required
                value={userInfo.email}
                onChange={(e) => setUserInfo({ ...userInfo, email: e.target.value })}
                type="email"
                id="email"
                placeholder="john@example.com"
                className="w-full h-10 rounded-md border px-3 py-2 pl-10 focus:ring-2 focus:ring-[#10b5cb]"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                required
                value={userInfo.password}
                onChange={(e) => setUserInfo({ ...userInfo, password: e.target.value })}
                type="password"
                id="password"
                placeholder="••••••••"
                className="w-full h-10 rounded-md border px-3 py-2 pl-10 focus:ring-2 focus:ring-[#10b5cb]"
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="confirmPassword">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                required
                value={userInfo.confirmPassword}
                onChange={(e) => setUserInfo({ ...userInfo, confirmPassword: e.target.value })}
                type="password"
                id="confirmPassword"
                placeholder="••••••••"
                className="w-full h-10 rounded-md border px-3 py-2 pl-10 focus:ring-2 focus:ring-[#10b5cb]"
              />
            </div>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full h-11 rounded-md px-8 text-sm font-medium bg-[#10b5cb] text-white hover:bg-[#0da7bb] transition flex items-center justify-center gap-2"
          >
            Create Account
            <ArrowRight className="h-5 w-5" />
          </button>
        </form>

        {/* Login Link */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Already have an account?{" "}
            <Link to="/login" className="text-[#10b5cb] font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>

        {/* ⭐ Apply as Doctor Link */}
        <div className="mt-3 text-center">
          <p className="text-sm text-gray-500">
            Want to join as a doctor?{" "}
            <Link
              to="/apply-doctor"
              className="text-[#10b5cb] font-medium hover:underline"
            >
              Apply as Doctor
            </Link>
          </p>
        </div>

        {/* Terms */}
        <div className="mt-8 pt-6 border-t">
          <p className="text-xs text-center text-gray-500">
            By creating an account, you agree to our{" "}
            <Link to="/terms" className="text-[#10b5cb] hover:underline">Terms of Service</Link>{" "}
            and{" "}
            <Link to="/privacy" className="text-[#10b5cb] hover:underline">Privacy Policy</Link>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
