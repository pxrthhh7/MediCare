import React from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

const UserDash = () => {
    const navigate = useNavigate();

    const userName = localStorage.getItem("userName"); 
    const userEmail = localStorage.getItem("userEmail");

    const handleLogout = () => {
        Cookies.remove("token")    
        localStorage.removeItem("userName");
        localStorage.removeItem("userEmail");
        navigate("/login");
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
            <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-sm text-center">

                {/* Dummy Profile Pic */}
                <div className="flex justify-center mb-4">
                    <div className="w-24 h-24 rounded-full bg-[#10b5cb] flex items-center justify-center text-white text-4xl font-bold">
                        {userName ? userName.charAt(0).toUpperCase() : "U"}
                    </div>
                </div>

                {/* User Info */}
                <h2 className="text-xl font-bold text-gray-800 mb-1">
                    {userName || "User Name"}
                </h2>

                <p className="text-gray-500 mb-6">
                    {userEmail || "user@email.com"}
                </p>

                {/* Logout Button */}
                <button
                    onClick={handleLogout}
                    className="w-full bg-red-500 text-white py-2 rounded-lg font-semibold hover:bg-red-600 transition"
                >
                    Logout
                </button>

            </div>
        </div>
    );
};

export default UserDash;
