import axios from 'axios';
import React, { useEffect, useState } from 'react';
import DoctorDetails from './DoctorDetails';
import { toast } from "react-toastify";

const ManageDoctoreAdmin = () => {
    const [doctorApplications, setDoctorApplications] = useState([]);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [actionLoading, setActionLoading] = useState(null);

    // Disable background scroll when popup opens
    useEffect(() => {
        document.body.style.overflow = selectedDoctor ? "hidden" : "auto";
        return () => (document.body.style.overflow = "auto");
    }, [selectedDoctor]);

    useEffect(() => {
        fetchDoctors();
    }, []);

    const fetchDoctors = () => {
        axios
            .get("http://localhost:5000/doctor/all-applications")
            .then((res) => setDoctorApplications(res.data.data))
            .catch((err) => console.log(err));
    };

    const onSelect = (doctor) => {
        if (doctor.status === "approved") return;
        setSelectedDoctor(doctor);
    };

    // Approve doctor
    const handleApprove = async (doctorId) => {
        setActionLoading(doctorId);
        try {
            await axios.post("http://localhost:5000/doctor/approve", { doctorId });
            toast.success("Doctor approved successfully!");
            fetchDoctors();
            setSelectedDoctor(null);
        } catch (error) {
            toast.error("Error approving doctor");
        }
        setActionLoading(null);
    };

    // Reject doctor
    const handleReject = async (doctorId) => {
        setActionLoading(doctorId);
        try {
            await axios.delete("http://localhost:5000/doctor/reject", { data: { doctorId } });
            toast.success("Doctor rejected successfully!");
            fetchDoctors();
            setSelectedDoctor(null);
        } catch (error) {
            toast.error("Error rejecting doctor");
        }
        setActionLoading(null);
    };

    return (
        <div className="min-h-screen bg-[#f8fafa] p-3 sm:p-4 md:p-6 overflow-x-hidden">
            <h1 className="text-2xl md:text-3xl font-bold text-center mb-8 text-[#10b5cb]">
                Doctor Applications
            </h1>

            {/* 🌟 DESKTOP TABLE VIEW (only lg and above) */}
            <div className="hidden lg:block w-full rounded-xl shadow-lg border border-gray-200 bg-white overflow-x-auto">
                <table className="w-full min-w-[800px] text-base">
                    <thead className="bg-[#10b5cb]/10 text-[#10b5cb]">
                        <tr>
                            <th className="py-3 px-6 text-left font-semibold">Name</th>
                            <th className="py-3 px-6 text-left font-semibold">Email</th>
                            <th className="py-3 px-6 text-left font-semibold">Experience</th>
                            <th className="py-3 px-6 text-left font-semibold">Status</th>
                            <th className="py-3 px-6 text-left font-semibold">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {doctorApplications.map((doc) => (
                            <tr
                                key={doc._id}
                                className={`border-b transition ${doc.status === "approved"
                                    ? "bg-green-50 cursor-not-allowed"
                                    : "hover:bg-[#10b5cb]/5 cursor-pointer"
                                    }`}
                                onClick={() => onSelect(doc)}
                            >
                                <td className="py-3 px-6">{doc.fullName}</td>
                                <td className="py-3 px-6">{doc.email}</td>
                                <td className="py-3 px-6">{doc.experience} yrs</td>

                                <td className={`py-3 px-6 font-semibold ${
                                    doc.status === "approved"
                                        ? "text-green-600"
                                        : doc.status === "rejected"
                                        ? "text-red-600"
                                        : "text-yellow-600"
                                }`}>
                                    {doc.status || "Pending"}
                                </td>

                                <td
                                    className="py-3 px-6 flex gap-2"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    {doc.status !== "approved" && (
                                        <button
                                            disabled={actionLoading === doc._id}
                                            onClick={() => handleApprove(doc._id)}
                                            className={`px-4 py-2 rounded-md text-white transition
                                            ${actionLoading === doc._id ? "bg-gray-400 cursor-not-allowed" : "bg-[#10b5cb] hover:bg-[#0da7bb]"}`}
                                        >
                                            Approve
                                        </button>
                                    )}

                                    <button
                                        disabled={actionLoading === doc._id}
                                        onClick={() => handleReject(doc._id)}
                                        className={`px-4 py-2 rounded-md text-white transition
                                        ${actionLoading === doc._id ? "bg-gray-400 cursor-not-allowed" : "bg-[#f2805a] hover:bg-[#e06d48]"}`}
                                    >
                                        {doc.status === "approved" ? "Delete" : "Reject"}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* 🌟 MOBILE + TABLET CARD VIEW (lg:hidden) */}
            <div className="lg:hidden space-y-4">
                {doctorApplications.map((doc) => (
                    <div
                        key={doc._id}
                        onClick={() => onSelect(doc)}
                        className={`border rounded-lg shadow-md p-4 bg-white transition 
                        ${doc.status === "approved" ? "bg-green-50 cursor-not-allowed" : "hover:bg-[#10b5cb]/5 cursor-pointer"}`}
                    >
                        <p className="text-lg font-semibold text-gray-800">{doc.fullName}</p>

                        <p className="text-gray-600 text-sm">Email: {doc.email}</p>
                        <p className="text-gray-600 text-sm">Experience: {doc.experience} yrs</p>

                        <p className={`font-semibold mt-1 ${
                            doc.status === "approved"
                                ? "text-green-600"
                                : doc.status === "rejected"
                                ? "text-red-600"
                                : "text-yellow-600"
                        }`}>
                            Status: {doc.status || "Pending"}
                        </p>

                        <div className="flex gap-2 mt-4" onClick={(e) => e.stopPropagation()}>
                            {doc.status !== "approved" && (
                                <button
                                    disabled={actionLoading === doc._id}
                                    onClick={() => handleApprove(doc._id)}
                                    className={`flex-1 py-2 rounded-md text-white transition 
                                    ${actionLoading === doc._id ? "bg-gray-400" : "bg-[#10b5cb] hover:bg-[#0da7bb]"}`}
                                >
                                    Approve
                                </button>
                            )}

                            <button
                                disabled={actionLoading === doc._id}
                                onClick={() => handleReject(doc._id)}
                                className={`flex-1 py-2 rounded-md text-white transition 
                                ${actionLoading === doc._id ? "bg-gray-400" : "bg-[#f2805a] hover:bg-[#e06d48]"}`}
                            >
                                {doc.status === "approved" ? "Delete" : "Reject"}
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* EMPTY STATE */}
            {doctorApplications.length === 0 && (
                <p className="text-center text-gray-500 text-lg mt-6">No doctor applications found.</p>
            )}

            {/* POPUP */}
            {selectedDoctor && (
                <DoctorDetails
                    doctor={selectedDoctor}
                    onClose={() => setSelectedDoctor(null)}
                    handleApprove={handleApprove}
                    handleReject={handleReject}
                />
            )}
        </div>
    );
};

export default ManageDoctoreAdmin;
