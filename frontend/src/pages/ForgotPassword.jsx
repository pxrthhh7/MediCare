import React, { useState } from "react";
import { Mail, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const ForgotPassword = () => {
    const navigate = useNavigate();

    // Email state
    const [email, setEmail] = useState("");

    // Handle Send OTP
    const handleSendOtp = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post("http://localhost:5000/auth/send-otp", { email });
            alert(res.data.message);

            
            if (res.data.success) {
                localStorage.setItem("forgotEmail", email);
                navigate("/verify-otp");                
            }

        } catch (error) {
            console.log(error);
            alert("Error sending OTP");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-[#f8fafa] to-[#10b5cb]/10 p-4">
            <div className="w-full max-w-md bg-white border rounded-lg shadow-xl">

                {/* Title */}
                <div className="flex flex-col p-6 space-y-3 text-center">
                    <h3 className="font-bold tracking-tight text-3xl text-[#10b5cb]">
                        Forgot Password
                    </h3>
                    <p className="text-gray-500 text-base">
                        Enter your email to receive an OTP.
                    </p>
                </div>

                {/* Form */}
                <div className="p-6 pt-0">
                    <form className="space-y-6" onSubmit={handleSendOtp}>

                        {/* Email Field */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium" htmlFor="email">
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />

                                <input
                                    required
                                    type="email"
                                    id="email"
                                    placeholder="your.email@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="flex h-10 w-full rounded-md border px-3 py-2 pl-10 text-base
                  placeholder:text-gray-400 focus:ring-2 focus:ring-[#10b5cb] outline-none"
                                />
                            </div>
                        </div>

                        {/* Send OTP Button */}
                        <button
                            type="submit"
                            className="w-full h-12 cursor-pointer text-base font-semibold rounded-md
              bg-[#10b5cb] text-white hover:bg-[#0da7bb] transition flex items-center justify-center"
                        >
                            Send OTP
                        </button>
                    </form>

                    {/* Back to Login */}
                    <div className="mt-6 text-center">
                        <Link
                            to="/login"
                            className="inline-flex items-center cursor-pointer gap-2 text-sm text-gray-500 hover:text-[#10b5cb] transition"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back to Login
                        </Link>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ForgotPassword;
