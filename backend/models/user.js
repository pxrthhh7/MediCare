const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: ["patient", "super-admin"],
        default: "patient"
    },

    // ⭐ OTP for Forgot Password
    otp: {
        type: String,
        default: null
    },

    // ⭐ OTP expiry (5 mins)
    otpExpires: {
        type: Date,
        default: null
    }
});

module.exports = mongoose.model("user", userSchema);
