import React, { useState } from "react";
import { Mail, ArrowRight, Stethoscope } from "lucide-react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const DoctorForgotPassword = () => {
    const [email, setEmail] = useState("");
    const navigate = useNavigate();

    const handleSendOtp = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post("http://localhost:5000/doctor/send-otp", { email });

            alert(res.data.message);

            if (res.data.success) {
                localStorage.setItem("forgotEmail", email);
                navigate("/doctor-verify-otp");
            }

        } catch (error) {
            console.log(error);
            alert("Something went wrong!");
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
                    Forgot Password?
                    <span className="block bg-gradient-to-r from-[#10b5cb] to-[#f2805a] bg-clip-text text-transparent">
                        Reset Securely
                    </span>
                </h1>

                <p className="text-lg text-gray-500">
                    Enter your registered email to receive OTP.
                </p>
            </div>

            {/* RIGHT Card */}
            <div className="rounded-lg border bg-white p-8 lg:p-10 shadow-xl w-full max-w-md">
                <div className="mb-8">
                    <h2 className="text-3xl font-bold mb-2">Doctor Forgot Password</h2>
                    <p className="text-gray-500">We will send an OTP to your registered email.</p>
                </div>

                <form className="space-y-6" onSubmit={handleSendOtp}>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                                required
                                type="email"
                                placeholder="doctor@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="flex h-10 w-full rounded-md border px-3 py-2 pl-10 focus:ring-2 focus:ring-[#10b5cb]"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full h-11 px-8 cursor-pointer rounded-md text-sm font-medium bg-[#10b5cb] text-white hover:bg-[#0da7bb] transition flex items-center justify-center gap-2"
                    >
                        Send OTP
                        <ArrowRight className="h-5 w-5" />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default DoctorForgotPassword;
