import React, { useState } from "react";
import { Lock, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const ResetPassword = () => {
    const [password, setPassword] = useState("");
    const [confPass, setConfPass] = useState("");

    const navigate = useNavigate();
    const email = localStorage.getItem("forgotEmail");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password !== confPass) {
            alert("Passwords do not match!");
            return;
        }

        try {
            const res = await axios.post("http://localhost:5000/auth/reset-password", {
                email: email,
                password: password,
            });

            alert(res.data.message);

            if (res.data.success) {
                localStorage.removeItem("forgotEmail"); 
                navigate("/login"); 
            }

        } catch (error) {
            console.log(error);
            alert("Reset failed!");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-[#f8fafa] to-[#10b5cb]/10 p-4">
            <div className="w-full max-w-md bg-white border rounded-lg shadow-xl">

                {/* Title */}
                <div className="flex flex-col space-y-1.5 p-6 text-center">
                    <h3 className="font-semibold tracking-tight text-3xl text-[#10b5cb]">
                        Reset Password
                    </h3>
                </div>

                {/* Form */}
                <div className="p-6 pt-0">
                    <form className="space-y-6" onSubmit={handleSubmit}>

                        {/* New Password */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium" htmlFor="newPassword">
                                New Password
                            </label>

                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />

                                <input
                                    onChange={(e) => setPassword(e.target.value)}
                                    type="password"
                                    id="newPassword"
                                    placeholder="Enter new password"
                                    className="flex h-10 w-full rounded-md border px-3 py-2 pl-10 text-base 
                                    placeholder:text-gray-400 focus:ring-2 focus:ring-[#10b5cb] outline-none"
                                    required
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
                                    onChange={(e) => setConfPass(e.target.value)}
                                    type="password"
                                    id="confirmPassword"
                                    placeholder="Confirm new password"
                                    className="flex h-10 w-full rounded-md border px-3 py-2 pl-10 text-base 
                                    placeholder:text-gray-400 focus:ring-2 focus:ring-[#10b5cb] outline-none"
                                    required
                                />
                            </div>
                        </div>

                        {/* Reset Button */}
                        <button
                            type="submit"
                            className="w-full h-12 text-base font-semibold rounded-md
                            bg-[#10b5cb] text-white hover:bg-[#0da7bb] transition"
                        >
                            Reset Password
                        </button>
                    </form>

                    {/* Back to Login */}
                    <div className="mt-6 text-center">
                        <Link
                            to="/login"
                            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#10b5cb] transition"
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

export default ResetPassword;
