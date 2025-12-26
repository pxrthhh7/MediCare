import React, { useEffect, useState } from "react";
import axios from "axios";
import { Stethoscope, Trash2, CheckCircle, Clock } from "lucide-react";
import { toast } from "react-toastify";

const ManageDoctors = () => {
    const [doctors, setDoctors] = useState([]);

    const fetchDoctors = async () => {
        try {
            const res = await axios.get("http://localhost:5000/doctor/fetch-doctors");
            setDoctors(res.data.doctorsData || []);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchDoctors();
    }, []);

    const approveDoctor = async (id) => {
        try {
            await axios.put(`http://localhost:5000/doctor/update-status/${id}`, {
                status: "active",
            });
            toast.success("Doctor approved!");
            fetchDoctors();
        } catch (error) {
            toast.error("Error approving doctor");
        }
    };

    const deleteDoctor = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/doctor/delete/${id}`);
            toast.success("Doctor deleted");
            fetchDoctors();
        } catch (error) {
            toast.error("Error deleting doctor");
        }
    };

    return (
        <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#10b5cb] mb-6">
                Manage All Doctors
            </h2>

            <div className="space-y-6">
                {doctors.length === 0 && (
                    <p className="text-gray-600 text-lg">No doctors found.</p>
                )}

                {doctors.map((doc) => (
                    <div
                        key={doc._id}
                        className="bg-white border shadow-md p-4 sm:p-6 rounded-xl 
                        flex flex-col md:flex-row md:items-center md:justify-between gap-4"
                    >
                        {/* LEFT: IMAGE + INFO */}
                        <div className="flex items-center gap-4 w-full md:w-auto">
                            <img
                                src={doc.image}
                                alt={doc.fullName}
                                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover 
                                border-4 border-[#10b5cb]/20"
                            />

                            <div className="flex-1 text-center sm:text-left">
                                <h3 className="text-lg sm:text-xl font-semibold text-[#10b5cb]">
                                    {doc.fullName}
                                </h3>

                                <p className="flex justify-center sm:justify-start items-center gap-2 text-gray-600 text-sm sm:text-base">
                                    <Stethoscope className="w-4 h-4" />
                                    {doc.specialization}
                                </p>

                                <p className="flex justify-center sm:justify-start items-center gap-2 text-gray-600 text-sm sm:text-base">
                                    <Clock className="w-4 h-4" />
                                    {doc.experience} years experience
                                </p>

                                <span
                                    className={`px-3 py-1 mt-2 inline-block rounded-full text-xs sm:text-sm font-semibold
                                    ${doc.status === "active"
                                            ? "bg-green-100 text-green-700"
                                            : doc.status === "pending"
                                                ? "bg-yellow-100 text-yellow-700"
                                                : "bg-red-100 text-red-700"
                                        }`}
                                >
                                    {doc.status.toUpperCase()}
                                </span>
                            </div>
                        </div>

                        {/* RIGHT: BUTTONS */}
                        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                            {doc.status !== "active" && (
                                <button
                                    onClick={() => approveDoctor(doc._id)}
                                    className="w-full sm:w-auto px-4 py-2 bg-green-500 text-white 
                                    rounded-lg hover:bg-green-600 flex items-center justify-center gap-2"
                                >
                                    <CheckCircle className="w-5 h-5" /> Approve
                                </button>
                            )}

                            <button
                                onClick={() => deleteDoctor(doc._id)}
                                className="w-full sm:w-auto px-4 py-2 bg-red-500 text-white 
                                rounded-lg hover:bg-red-600 flex items-center justify-center gap-2"
                            >
                                <Trash2 className="w-5 h-5" /> Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ManageDoctors;
