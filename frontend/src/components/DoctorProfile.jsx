import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
    User,
    Mail,
    Phone,
    Stethoscope,
    Award,
    Briefcase,
    IndianRupee,
    Clock,
} from "lucide-react";

const DoctorProfile = ({ doctorId }) => {
    const [doctor, setDoctor] = useState(null);
    const [loading, setLoading] = useState(true);

    // FETCH DOCTOR PROFILE
    const fetchDoctorProfile = async () => {
        try {
            const res = await axios.get(
                `http://localhost:5000/doctor/${doctorId}`
            );

            console.log("Doctor profile API:", res.data);

            setDoctor(res.data.doctor);
        } catch (error) {
            toast.error("Failed to load profile");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (doctorId) fetchDoctorProfile();
    }, [doctorId]);

    // LOADING STATE
    if (loading) {
        return (
            <div className="text-center py-20 text-gray-500">
                Loading profile...
            </div>
        );
    }

    // SAFETY CHECK
    if (!doctor) {
        return (
            <div className="text-center py-20 text-red-500">
                Doctor profile not found
            </div>
        );
    }

    return (
        <div className="space-y-8">

            {/* HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <img
                    src={doctor.image}
                    alt="Doctor"
                    className="w-28 h-28 rounded-full object-cover border-4 border-[#10b5cb]"
                />

                <div>
                    <h2 className="text-3xl font-bold text-[#10b5cb]">
                        {doctor.fullName}
                    </h2>
                    <p className="text-gray-600">{doctor.specialization}</p>

                    <span
                        className={`inline-block mt-2 px-3 py-1 rounded-full text-sm font-semibold
                ${doctor.status === "active"
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }
                `}
                    >
                        {doctor.status}
                    </span>
                </div>
            </div>

            {/* INFO GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* PERSONAL INFO */}
                <div className="bg-white border rounded-xl shadow p-6 space-y-4">
                    <h3 className="text-xl font-semibold text-[#10b5cb]">
                        Personal Information
                    </h3>

                    <InfoRow icon={Mail} label="Email" value={doctor.email} />
                    <InfoRow icon={Phone} label="Phone" value={doctor.phone} />
                    <InfoRow icon={Award} label="Qualification" value={doctor.qualifications} />
                    <InfoRow
                        icon={Briefcase}
                        label="Experience"
                        value={`${doctor.experience} Years`}
                    />
                </div>

                {/* PROFESSIONAL INFO */}
                <div className="bg-white border rounded-xl shadow p-6 space-y-4">
                    <h3 className="text-xl font-semibold text-[#10b5cb]">
                        Professional Details
                    </h3>

                    <InfoRow icon={Stethoscope} label="Specialization" value={doctor.specialization} />
                    <InfoRow icon={IndianRupee} label="Consultation Fee" value={`₹ ${doctor.fees}`} />
                    <InfoRow
                        icon={Clock}
                        label="Working Hours"
                        value={`${doctor.startTime} - ${doctor.endTime}`}
                    />
                    <InfoRow icon={User} label="License No." value={doctor.licenseNumber} />
                </div>
            </div>

            {/* BIO */}
            <div className="bg-white border rounded-xl shadow p-6">
                <h3 className="text-xl font-semibold text-[#10b5cb] mb-2">
                    About Doctor
                </h3>
                <p className="text-gray-600 leading-relaxed">
                    {doctor.bio || "No bio available"}
                </p>
            </div>
        </div>
    );
};

const InfoRow = ({ icon: Icon, label, value }) => (
    <div className="flex items-start gap-3 text-gray-700 text-sm">
        <Icon className="w-5 h-5 text-[#10b5cb] shrink-0" />
        <div>
            <p className="font-medium">{label}</p>
            <p className="text-gray-600">{value}</p>
        </div>
    </div>
);

export default DoctorProfile;
