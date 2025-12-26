import React, { useState, useEffect } from "react";
import { Stethoscope, ArrowRight, Mail, Lock } from "lucide-react";
import axios from "axios";
import Cookies from "js-cookie";
import { Link, useNavigate } from "react-router-dom";

const DoctorLogin = () => {

    const navigate = useNavigate();

    // ---------------- AUTO LOGIN ----------------
    useEffect(() => {
        const token = Cookies.get("doctorToken");

        if (token) {
            axios.post("http://localhost:5000/doctor/doctor-auto-login", { token })
                .then((res) => {
                    if (res.data.loggedIn) {
                        navigate("/doctor-dashboard");
                    }
                })
                .catch(() => { });
        }
    }, []);

    // ---------------- FORM STATE ----------------
    const [doctor, setDoctor] = useState({
        email: "",
        password: "",
    });

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post("http://localhost:5000/doctor/doctor-login", doctor);

            alert(res.data.message);

            if (res.data.token) {
                Cookies.set("doctorToken", res.data.token, { expires: 7 });
                Cookies.set("doctorId", res.data.doctor._id, { expires: 7 })
                navigate("/doctor-dashboard");
            }

        } catch (err) {
            console.log(err);
            alert("Login failed!");
        }
    };

    return (
        <div className="w-full max-w-6xl mx-auto min-h-screen flex justify-center items-center px-4 py-6 lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center">

            {/* LEFT — Branding */}
            <div className="hidden lg:block space-y-6">
                <Link className="flex items-center gap-2 group mb-8" to="/">
                    <div className="p-3 bg-[#10b5cb] rounded-xl group-hover:scale-110 transition-transform">
                        <Stethoscope className="h-8 w-8 text-white" />
                    </div>
                    <span className="text-2xl font-bold bg-gradient-to-r from-[#10b5cb] to-[#f2805a] bg-clip-text text-transparent">
                        MediCare
                    </span>
                </Link>

                <h1 className="text-5xl font-bold leading-tight">
                    Doctor Login
                    <span className="block bg-gradient-to-r from-[#10b5cb] to-[#f2805a] bg-clip-text text-transparent">
                        Access Your Dashboard
                    </span>
                </h1>

                <p className="text-lg text-gray-500">
                    Manage appointments, update your profile, and connect with your patients.
                </p>
            </div>

            {/* RIGHT — Login Card */}
            <div className="rounded-lg border bg-white p-8 lg:p-10 shadow-xl w-full max-w-md">

                <div className="mb-8">
                    <h2 className="text-3xl font-bold mb-2">Doctor Sign In</h2>
                    <p className="text-gray-500">Login to continue to your doctor dashboard</p>
                </div>

                <form className="space-y-6" onSubmit={handleLogin}>

                    {/* Email */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                                required
                                type="email"
                                placeholder="doctor@example.com"
                                value={doctor.email}
                                onChange={(e) =>
                                    setDoctor({ ...doctor, email: e.target.value })
                                }
                                className="flex h-10 w-full rounded-md border px-3 py-2 pl-10 focus:ring-2 focus:ring-[#10b5cb]"
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label className="text-sm font-medium">Password</label>

                            {/* ⭐ ADDED FORGOT PASSWORD LINK ⭐ */}
                            <Link to="/doctor-forgot-password" className="text-sm text-[#10b5cb] hover:underline">
                                Forgot password?
                            </Link>
                        </div>

                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />

                            <input
                                required
                                type="password"
                                placeholder="••••••••"
                                value={doctor.password}
                                onChange={(e) => setDoctor({ ...doctor, password: e.target.value })}
                                className="flex h-10 w-full rounded-md border px-3 py-2 pl-10 focus:ring-2 focus:ring-[#10b5cb]"
                            />
                        </div>
                    </div>


                    {/* Button */}
                    <button
                        type="submit"
                        className="w-full h-11 px-8 cursor-pointer rounded-md text-sm font-medium bg-[#10b5cb] text-white hover:bg-[#0da7bb] transition flex items-center justify-center gap-2"
                    >
                        Sign In
                        <ArrowRight className="h-5 w-5" />
                    </button>
                </form>

                {/* Back to Patient Login */}
                <div className="mt-6 text-center">
                    <p className="text-sm text-gray-500">
                        Not a doctor?{" "}
                        <Link to="/login" className="text-[#10b5cb] hover:underline">
                            Login as Patient
                        </Link>
                    </p>
                </div>

                {/* Terms */}
                <div className="mt-8 pt-6 border-t">
                    <p className="text-xs text-center text-gray-500">
                        By logging in, you agree to our{" "}
                        <Link to="/terms" className="text-[#10b5cb] hover:underline">Terms of Service</Link>{" "}
                        and{" "}
                        <Link to="/privacy" className="text-[#10b5cb] hover:underline">Privacy Policy</Link>.
                    </p>
                </div>

            </div>
        </div>
    );
};

export default DoctorLogin;
