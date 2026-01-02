import React from "react";
import { Stethoscope, ArrowRight, Mail, Lock } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { useEffect } from "react";
import { toast } from "react-toastify";

const Login = () => {
    const navigate = useNavigate()

    useEffect(() => {
        const token = Cookies.get("token");

        if (token) {
            axios.post("http://localhost:5000/auth/auto-login", { token: token })
                .then(res => {
                    if (res.data.loggedIn) {
                        if (res.data.isAdmin) {
                            navigate('/super-admin')
                        } else {
                            navigate('/')
                        }
                    }
                });
        }
    }, [])

    const [userInfo, setUserInfo] = useState({
        email: "",
        password: ""
    });


    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(
                "http://localhost:5000/auth/login",
                userInfo
            );

            if (!res.data.success) {
                toast.error(res.data.message || "Login failed");
                return;
            }

            toast.success(res.data.message || "Login successful");

            Cookies.set("token", res.data.token, { expires: 7 });

            localStorage.setItem("role", res.data.isAdmin ? "admin" : "user");

            if (res.data.isAdmin) {
                setTimeout(() => {
                    navigate("/");
                }, 1500);
            } else {
                localStorage.setItem("userName", res.data.user.name);
                localStorage.setItem("userEmail", res.data.user.email);
                setTimeout(() => {
                    navigate("/");
                }, 1500);

            }

        } catch (error) {
            console.log(error);
            toast.error("Server error. Please try again.");
        }
    };

    return (
        <div className="w-full max-w-6xl mx-auto min-h-screen flex justify-center items-center px-4 py-6 lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center">

            {/* LEFT SIDE — Branding */}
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
                    Welcome back to
                    <span className="block bg-gradient-to-r from-[#10b5cb] to-[#f2805a] bg-clip-text text-transparent">
                        Better Healthcare
                    </span>
                </h1>

                <p className="text-lg text-gray-500">
                    Access your appointments, health records, and connect with top healthcare professionals.
                </p>
            </div>

            {/* RIGHT SIDE — Login Card */}
            <div className="rounded-lg border bg-white p-8 lg:p-10 shadow-xl w-full max-w-md">

                <div className="mb-8">
                    <h2 className="text-3xl font-bold mb-2">Sign In</h2>
                    <p className="text-gray-500">Enter your credentials to access your account</p>
                </div>

                <form className="space-y-6" onSubmit={handleLogin}>

                    {/* Email */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium" htmlFor="email">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                                required
                                value={userInfo.email}
                                onChange={(e) => setUserInfo({ ...userInfo, email: e.target.value })}
                                type="email"
                                id="email"
                                placeholder="doctor@example.com"
                                className="flex h-10 w-full rounded-md border px-3 py-2 pl-10 focus:ring-2 focus:ring-[#10b5cb]"
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label className="text-sm font-medium" htmlFor="password">Password</label>
                            <Link to="/forgot-password" className="text-sm text-[#10b5cb] hover:underline">
                                Forgot password?
                            </Link>
                        </div>

                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                                required
                                value={userInfo.password}
                                onChange={(e) => setUserInfo({ ...userInfo, password: e.target.value })}
                                type="password"
                                id="password"
                                placeholder="••••••••"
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

                {/* Signup Link */}
                <div className="mt-6 text-center">
                    <p className="text-sm text-gray-500">
                        Don't have an account?{" "}
                        <Link to="/signup" className="text-[#10b5cb] font-medium hover:underline">
                            Create account
                        </Link>
                    </p>
                </div>

                {/* ⭐ Doctor Login Link (NEW) */}
                <div className="mt-3 text-center">
                    <p className="text-sm text-gray-500">
                        Are you a doctor?{" "}
                        <Link to="/doctor-login" className="text-[#10b5cb] font-medium hover:underline">
                            Login as Doctor
                        </Link>
                    </p>
                </div>

                {/* Terms */}
                <div className="mt-8 pt-6 border-t">
                    <p className="text-xs text-center text-gray-500">
                        By signing in, you agree to our{" "}
                        <Link to="/terms" className="text-[#10b5cb] hover:underline">Terms of Service</Link>{" "}
                        and{" "}
                        <Link to="/privacy" className="text-[#10b5cb] hover:underline">Privacy Policy</Link>.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
