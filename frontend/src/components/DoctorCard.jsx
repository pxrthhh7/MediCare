import React from "react";
import { Star, Calendar, Clock, DollarSign } from "lucide-react";

const DoctorCard = ({ doctor }) => {
    return (
        <div
            className="rounded-lg bg-white shadow-sm overflow-hidden hover:shadow-xl 
                 group transition-all duration-300 hover:-translate-y-1"
        >
            {/* Image */}
            <div className="relative h-56 overflow-hidden">
                <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />

                <div className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs">
                    Available Today
                </div>
            </div>

            {/* Info */}
            <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                    <div>
                        <h3 className="text-lg font-semibold">{doctor.fullName}</h3>
                        <p className="text-sm text-[#10b5cb] font-medium">{doctor.specialization}</p>
                    </div>
                </div>

                <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-[#10b5cb]" />
                        <span>{doctor.experience} years experience</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-[#10b5cb]" />
                        <p>
                            <span>{doctor.startTime}</span>
                            <span> to </span>
                            <span>{doctor.endTime}</span>
                        </p>
                    </div>
                    <div className="flex items-center gap-2 font-semibold text-gray-800">
                        <DollarSign className="h-4 w-4 text-[#f2805a]" />
                        <span>${doctor.fees} consultation fee</span>
                    </div>
                </div>

                {/* Button */}
                <a
                    href={`/book/${doctor._id}`}
                    className="bg-[#10b5cb] text-white w-full flex items-center justify-center gap-2 
                     h-10 rounded-md hover:bg-[#0da7bb] transition"
                >
                    <Calendar className="h-4 w-4" />
                    Book Appointment
                </a>
            </div>
        </div>
    );
};

export default DoctorCard;
