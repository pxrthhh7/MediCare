import React, { useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const VerifyOtp = () => {
    const inputs = useRef([]);
    const [otp, setOtp] = useState("");

    const navigate = useNavigate();
    const { state } = useLocation();

    const handleChange = (e, index) => {
        let value = e.target.value;

        if (!/^\d$/.test(value)) {
            e.target.value = "";
            return;
        }

        const otpArray = otp.split("");
        otpArray[index] = value;
        setOtp(otpArray.join(""));

        if (index < 5) inputs.current[index + 1].focus();
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace") {
            e.preventDefault();
            if (inputs.current[index].value === "" && index > 0) {
                inputs.current[index - 1].focus();
            } else {
                inputs.current[index].value = "";
            }
        }
    };

    const email = localStorage.getItem("forgotEmail");

    const handleVerifyOtp = async () => {
        if (otp.length !== 6) {
            alert("Please enter a valid 6-digit OTP!");
            return;
        }

        try {
            const res = await axios.post("http://localhost:5000/auth/verify-otp", {
                email: email,
                otp: otp
            });

            alert(res.data.message);
            console.log(res.data.success)

            if (res.data.success) {
                navigate("/reset-password");
            }

        } catch (error) {
            console.log(error);
            alert("Verification failed");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-[#f8fafa] to-[#10b5cb]/10 p-4">
            <div className="w-full max-w-md bg-white border rounded-lg shadow-xl">

                {/* Title */}
                <div className="flex flex-col p-5 sm:p-6 space-y-2 sm:space-y-3 text-center">
                    <h3 className="font-bold tracking-tight text-2xl sm:text-3xl text-[#10b5cb]">
                        Verify OTP
                    </h3>
                    <p className="text-gray-500 text-sm sm:text-base">
                        Enter the 6-digit code sent to your email.
                    </p>
                </div>

                <div className="p-5 sm:p-6 pt-0 space-y-6">

                    {/* OTP Inputs */}
                    <div className="flex justify-center gap-1.5 sm:gap-3 flex-wrap">
                        {[0, 1, 2, 3, 4, 5].map((i) => (
                            <input
                                key={i}
                                ref={(el) => (inputs.current[i] = el)}
                                type="text"
                                maxLength={1}
                                inputMode="numeric"
                                onChange={(e) => handleChange(e, i)}
                                onKeyDown={(e) => handleKeyDown(e, i)}
                                className="
                  w-10 h-10 text-lg 
                  sm:w-12 sm:h-12 sm:text-xl
                  border rounded-md text-center font-semibold
                  focus:ring-2 focus:ring-[#10b5cb] outline-none
                "
                            />
                        ))}
                    </div>

                    {/* Verify Button */}
                    <button
                        onClick={handleVerifyOtp}
                        className="w-full h-11 sm:h-12 text-base font-semibold rounded-md
              bg-[#10b5cb] text-white hover:bg-[#0da7bb] transition"
                    >
                        Verify OTP
                    </button>

                    <div className="text-center space-y-2">
                        <button type="button" className="text-sm text-[#10b5cb] hover:underline">
                            Resend OTP
                        </button>

                        <div>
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
        </div>
    );
};

export default VerifyOtp;
