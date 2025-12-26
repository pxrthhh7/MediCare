import React, { useState } from "react";
import { Lock, ArrowRight, Stethoscope } from "lucide-react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const DoctorResetPassword = () => {
    const [passwords, setPasswords] = useState({
        password: "",
        confirmPassword: "",
    });

    const email = localStorage.getItem("forgotEmail");
    const navigate = useNavigate();

    const handleReset = async (e) => {
        e.preventDefault();

        if (passwords.password !== passwords.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        try {
            const res = await axios.post("http://localhost:5000/doctor/reset-password", {
                email,
                newPassword: passwords.password
            });

            alert(res.data.message);

            if (res.data.success) {
                navigate("/doctor-login");
            }

        } catch (error) {
            console.log(error);
            alert("Reset failed!");
        }
    };

    return (
        <div className="w-full max-w-6xl mx-auto min-h-screen flex justify-center items-center px-4 py-6 lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center">

            {/* LEFT Branding */}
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
                    Reset Password
                    <span className="block bg-gradient-to-r from-[#10b5cb] to-[#f2805a] bg-clip-text text-transparent">
                        Secure Your Account
                    </span>
                </h1>
            </div>

            {/* RIGHT Card */}
            <div className="rounded-lg border bg-white p-8 lg:p-10 shadow-xl w-full max-w-md">
                <div className="mb-8">
                    <h2 className="text-3xl font-bold mb-2">Create New Password</h2>
                    <p className="text-gray-500">Choose a strong password to secure your account.</p>
                </div>

                <form className="space-y-6" onSubmit={handleReset}>

                    {/* Password */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">New Password</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                                required
                                type="password"
                                placeholder="Enter new password"
                                value={passwords.password}
                                onChange={(e) =>
                                    setPasswords({ ...passwords, password: e.target.value })
                                }
                                className="flex h-10 w-full rounded-md border px-3 py-2 pl-10 focus:ring-2 focus:ring-[#10b5cb]"
                            />
                        </div>
                    </div>

                    {/* Confirm Password */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Confirm Password</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                                required
                                type="password"
                                placeholder="Re-enter new password"
                                value={passwords.confirmPassword}
                                onChange={(e) =>
                                    setPasswords({ ...passwords, confirmPassword: e.target.value })
                                }
                                className="flex h-10 w-full rounded-md border px-3 py-2 pl-10 focus:ring-2 focus:ring-[#10b5cb]"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full h-11 px-8 cursor-pointer rounded-md text-sm font-medium bg-[#10b5cb] text-white hover:bg-[#0da7bb] transition flex items-center justify-center gap-2"
                    >
                        Reset Password
                        <ArrowRight className="h-5 w-5" />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default DoctorResetPassword;
