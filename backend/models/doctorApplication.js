const mongoose = require("mongoose");

const doctorApplicationSchema = new mongoose.Schema(
    {
        imageUrl: {
            type: String,
            required: true
        },

        fullName: {
            type: String,
            required: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
        },

        phone: {
            type: String,
            required: true,
        },

        specialization: {
            type: String,
            required: true,
        },

        experience: {
            type: Number,
            required: true,
        },

        licenseNumber: {
            type: String,
            required: true,
            unique: true,
        },

        qualifications: {
            type: String,
            required: true,
        },

        bio: {
            type: String,
            default: "",
        },

        fees: {
            type: Number,
            required: true,
        },

        startTime: {
            type: String,
            required: true,
        },

        endTime: {
            type: String,
            required: true,
        },

        status: {
            type: String,
            default: "pending",
        }
    },

    {
        timestamps: true,
    }
);

module.exports = mongoose.model("DoctorApplication", doctorApplicationSchema);
