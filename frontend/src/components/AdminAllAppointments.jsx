import React, { useEffect, useState } from "react";
import axios from "axios";
import {
    Calendar,
    Clock,
    User,
    Stethoscope,
    Trash2,
    IndianRupee,
} from "lucide-react";
import { toast } from "react-toastify";

const AdminAllAppointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [loadingId, setLoadingId] = useState(null);

    const fetchAppointments = async () => {
        try {
            const res = await axios.get("http://localhost:5000/appointments/all");
            setAppointments(res.data.data || []);
        } catch (error) {
            console.log("Error fetching appointments:", error);
        }
    };

    useEffect(() => {
        fetchAppointments();
    }, []);

    // Delete appointment
    const deleteAppointment = async (id) => {
        setLoadingId(id);
        try {
            await axios.delete(`http://localhost:5000/appointments/delete/${id}`);
            toast.success("Appointment deleted");
            fetchAppointments();
        } catch (error) {
            console.log(error);
            toast.error("Error deleting appointment");
        }
        setLoadingId(null);
    };

    // Divide by status
    const pendingAppointments = appointments.filter((a) => a.status === "pending");
    const approvedAppointments = appointments.filter((a) => a.status === "approved");
    const rejectedAppointments = appointments.filter((a) => a.status === "rejected");
    const completedAppointments = appointments.filter((a) => a.status === "completed");

    // CARD UI
    const RenderCard = (app) => (
        <div
            key={app._id}
            className="bg-white border shadow-md p-6 rounded-xl flex justify-between items-center"
        >
            {/* Left */}
            <div className="space-y-2">
                <h3 className="text-xl font-semibold text-[#10b5cb] flex items-center gap-2">
                    <User className="w-5 h-5" /> {app.patientName}
                </h3>

                <p className="flex items-center gap-2 text-gray-600">
                    <Stethoscope className="w-4 h-4" />
                    Doctor: {app.doctorId?.fullName}
                </p>

                <p className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" /> {app.date}
                </p>

                <p className="flex items-center gap-2 text-gray-600">
                    <Clock className="w-4 h-4" /> {app.time}
                </p>

                <p className="flex items-center gap-2 text-gray-600">
                    <IndianRupee className="w-4 h-4" /> {app.fees}
                </p>

                <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold 
                        ${app.status === "pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : app.status === "approved"
                                ? "bg-green-100 text-green-700"
                                : app.status === "rejected"
                                    ? "bg-red-100 text-red-700"
                                    : "bg-blue-100 text-blue-700"
                        }
                `}
                >
                    {app.status}
                </span>
            </div>

            {/* Right - Delete */}
            <button
                onClick={() => deleteAppointment(app._id)}
                disabled={loadingId === app._id}
                className={`p-3 rounded-lg text-white cursor-pointer transition 
                    ${loadingId === app._id
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-red-500 hover:bg-red-600"
                    }
                `}
            >
                <Trash2 className="w-5 h-5" />
            </button>
        </div>
    );

    return (
        <div className="space-y-10">
            <h2 className="text-3xl font-bold text-[#10b5cb]">
                All Appointments
            </h2>

            {/* If no appointments exist anywhere */}
            {pendingAppointments.length === 0 &&
                approvedAppointments.length === 0 &&
                rejectedAppointments.length === 0 &&
                completedAppointments.length === 0 ? (
                <div className="text-center py-20">
                    <h3 className="text-2xl font-semibold text-gray-500">
                        No Appointments Found
                    </h3>
                </div>
            ) : (
                <>
                    {/* Pending */}
                    {pendingAppointments.length > 0 && (
                        <div>
                            <h3 className="text-2xl font-semibold text-yellow-600 mb-4">
                                Pending Appointments
                            </h3>
                            <div className="space-y-4">
                                {pendingAppointments.map((app) => RenderCard(app))}
                            </div>
                        </div>
                    )}

                    {/* Approved */}
                    {approvedAppointments.length > 0 && (
                        <div>
                            <h3 className="text-2xl font-semibold text-green-700 mb-4">
                                Approved Appointments
                            </h3>
                            <div className="space-y-4">
                                {approvedAppointments.map((app) => RenderCard(app))}
                            </div>
                        </div>
                    )}

                    {/* Rejected */}
                    {rejectedAppointments.length > 0 && (
                        <div>
                            <h3 className="text-2xl font-semibold text-red-600 mb-4">
                                Rejected Appointments
                            </h3>
                            <div className="space-y-4">
                                {rejectedAppointments.map((app) => RenderCard(app))}
                            </div>
                        </div>
                    )}

                    {/* Completed */}
                    {completedAppointments.length > 0 && (
                        <div>
                            <h3 className="text-2xl font-semibold text-blue-700 mb-4">
                                Completed Appointments
                            </h3>
                            <div className="space-y-4">
                                {completedAppointments.map((app) => RenderCard(app))}
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    );


};

export default AdminAllAppointments;
