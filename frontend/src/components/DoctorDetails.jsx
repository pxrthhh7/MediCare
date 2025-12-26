import React from "react";

const DoctorDetails = ({ doctor, onClose, handleApprove, handleReject }) => {
    if (!doctor) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-[9999] p-4 overflow-y-auto">
            <div className="bg-white w-full max-w-lg sm:max-w-2xl md:max-w-3xl rounded-lg shadow-lg p-4 sm:p-6 relative
                max-h-[90vh] overflow-y-auto md:overflow-y-visible overflow-x-hidden"
            >
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-2xl"
                >
                    ×
                </button>

                <div className="flex justify-center mb-5 mt-6">
                    <img
                        src={doctor.imageUrl}
                        className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover border"
                        alt=""
                    />
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-center mb-4">{doctor.fullName}</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700">
                    <p><b>Email:</b> {doctor.email}</p>
                    <p><b>Phone:</b> {doctor.phone}</p>
                    <p><b>Specialization:</b> {doctor.specialization}</p>
                    <p><b>Experience:</b> {doctor.experience} Years</p>
                    <p><b>License:</b> {doctor.licenseNumber}</p>
                    <p><b>Qualifications:</b> {doctor.qualifications}</p>
                    <p><b>Fees:</b> ₹{doctor.fees}</p>
                    <p><b>Timing:</b> {doctor.startTime} - {doctor.endTime}</p>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
                    {doctor.status !== "approved" && (
                        <button
                            onClick={() => handleApprove(doctor._id)}
                            className="bg-green-500 hover:bg-green-600 px-6 py-2 text-white rounded-md"
                        >
                            Approve
                        </button>
                    )}

                    <button
                        onClick={() => handleReject(doctor._id)}
                        className="bg-red-500 hover:bg-red-600 px-6 py-2 text-white rounded-md"
                    >
                        {doctor.status === "approved" ? "Delete" : "Reject"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DoctorDetails;
    