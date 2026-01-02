import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    Clock,
    DollarSign,
    Calendar,
    MapPin,
    Star,
} from "lucide-react";
import axios from "axios";
import { toast } from "react-toastify";
import Cookies from "js-cookie";

const BookAppointment = () => {
    const { id } = useParams();

    const [doctor, setDoctor] = useState(null);
    const [date, setDate] = useState("");
    const [selectedTime, setSelectedTime] = useState("");
    const [autoSlots, setAutoSlots] = useState([]);
    const [bookedSlots, setBookedSlots] = useState([]);

    const navigate = useNavigate();

    const today = new Date().toISOString().split("T")[0];

    const generateTimeSlots = (start, end) => {
        const slots = [];
        let current = new Date(`2025-01-01T${start}`);
        const endTime = new Date(`2025-01-01T${end}`);

        while (current <= endTime) {
            let hours = current.getHours();
            let minutes = current.getMinutes();

            const period = hours >= 12 ? "PM" : "AM";
            const displayHours = hours % 12 || 12;
            const displayMinutes = minutes.toString().padStart(2, "0");

            slots.push(`${displayHours}:${displayMinutes} ${period}`);
            current.setMinutes(current.getMinutes() + 30);
        }

        return slots;
    };

    useEffect(() => {
        axios
            .get("http://localhost:5000/doctor/fetch-doctors")
            .then((res) => {
                const doc = res.data.doctorsData.find((d) => d._id === id);
                setDoctor(doc);

                if (doc) {
                    const slots = generateTimeSlots(doc.startTime, doc.endTime);
                    setAutoSlots(slots);
                }
            })
            .catch((err) => console.log(err));
    }, [id]);

    useEffect(() => {
        if (date && doctor?._id) {
            setBookedSlots([]);
            setSelectedTime("");

            axios
                .get(
                    `http://localhost:5000/appointments/booked-slots/${doctor._id}?date=${date}`
                )
                .then((res) => {
                    if (res.data.success) {
                        setBookedSlots(res.data.slots);
                    }
                })
                .catch((err) => console.log(err));
        }
    }, [date, doctor]);

    if (!doctor) {
        return <p className="p-10 text-center text-lg">Loading…</p>;
    }

    const convertTo24Hour = (time) => {
        const [clock, period] = time.split(" ");
        let [hours, minutes] = clock.split(":").map(Number);

        if (period === "PM" && hours !== 12) hours += 12;
        if (period === "AM" && hours === 12) hours = 0;

        return `${hours.toString().padStart(2, "0")}:${minutes}`;
    };

    const convertToMinutes = (time12) => {
        const [clock, period] = time12.split(" ");
        let [hours, minutes] = clock.split(":").map(Number);

        if (period === "PM" && hours !== 12) hours += 12;
        if (period === "AM" && hours === 12) hours = 0;

        return hours * 60 + minutes;
    };

    const getCurrentMinutes = () => {
        const now = new Date();
        return now.getHours() * 60 + now.getMinutes();
    };

    const isUserLoggedIn = () => {
        return !!Cookies.get("token");
    };

    const isAdminUser = () => {
        return localStorage.getItem("role") === "admin";
    };

    const isDoctorLoggedIn = () => {
        return !!Cookies.get("doctorToken");
    };

    const handleBooking = async () => {

        if (!isUserLoggedIn()) {
            toast.info("Please login first to book an appointment");
            setTimeout(() => navigate("/login"), 1500);
            return;
        }

        if (isAdminUser()) {
            toast.warning("Admin accounts cannot book appointments");
            return;
        }

        if (isDoctorLoggedIn()) {
            toast.warning("Doctors cannot book appointments");
            return;
        }

        if (!date || !selectedTime) {
            return toast.error("Please select date & time");
        }

        try {
            const res = await axios.post(
                "http://localhost:5000/appointments/book",
                {
                    doctorId: doctor._id,
                    patientName: localStorage.getItem("userName"),
                    patientEmail: localStorage.getItem("userEmail"),
                    date,
                    time: convertTo24Hour(selectedTime),
                },
                {
                    headers: {
                        Authorization: `Bearer ${Cookies.get("token")}`,
                    },
                }
            );

            if (res.data.success) {
                toast.success("Appointment booked successfully!");
                navigate("/");
            } else {
                toast.error(res.data.message);
            }

        } catch {
            toast.error("Server error");
        }
    };

    return (
        <div className="container mx-auto px-4 py-12 pt-24">
            {/* Back Button */}
            <Link
                to="/doctors"
                className="inline-flex items-center gap-2 text-sm mb-8 
        px-4 py-2 rounded-md border hover:bg-gray-100 transition"
            >
                <ArrowLeft size={18} /> Back to Doctors
            </Link>

            <div className="grid lg:grid-cols-3 gap-8">

                {/* LEFT — Doctor Info */}
                <div className="lg:col-span-1">
                    <div className="rounded-lg bg-white border shadow-lg p-6 sticky top-24">
                        <div className="text-center mb-6">
                            <img
                                src={doctor.image}
                                alt={doctor.fullName}
                                className="w-32 h-32 rounded-full object-cover mx-auto mb-4 border-4 border-[#10b5cb]/20"
                            />

                            <h2 className="text-2xl font-bold">{doctor.fullName}</h2>
                            <p className="text-[#10b5cb] font-medium">
                                {doctor.specialization}
                            </p>

                            <div className="flex justify-center items-center gap-2 mt-3">
                                <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                                <span className="font-semibold text-yellow-600">4.9</span>
                                <span className="text-gray-400 text-sm">(245 reviews)</span>
                            </div>
                        </div>

                        <div className="space-y-4 border-t pt-6">
                            <div className="flex items-center gap-3">
                                <Clock className="h-5 w-5 text-[#10b5cb]" />
                                <div>
                                    <p className="text-sm text-gray-500">Experience</p>
                                    <p className="font-medium">{doctor.experience} years</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <DollarSign className="h-5 w-5 text-[#f2805a]" />
                                <div>
                                    <p className="text-sm text-gray-500">Consultation Fee</p>
                                    <p className="font-bold text-lg">${doctor.fees}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <Clock className="h-5 w-5 text-[#10b5cb]" />
                                <div>
                                    <p className="text-sm text-gray-500">Available</p>
                                    <p className="font-medium">
                                        {doctor.startTime} - {doctor.endTime}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <MapPin className="h-5 w-5 text-[#10b5cb]" />
                                <div>
                                    <p className="text-sm text-gray-500">Clinic Location</p>
                                    <p className="font-medium text-sm">MediCare Clinic</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT — Booking */}
                <div className="lg:col-span-2 space-y-6">

                    {/* Date */}
                    <div className="rounded-lg border bg-white shadow-md p-6">
                        <h2 className="text-xl font-semibold mb-4">Select Date</h2>
                        <input
                            type="date"
                            min={today}
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="border p-3 w-full rounded-md focus:ring-2 focus:ring-[#10b5cb]"
                        />
                    </div>

                    {/* Slots */}
                    <div className="rounded-lg border bg-white shadow-md p-6">
                        <h3 className="text-xl font-semibold mb-4">
                            Available Time Slots ({doctor.startTime} - {doctor.endTime})
                        </h3>

                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                            {autoSlots.map((slot) => {
                                const isBooked = bookedSlots.includes(slot);

                                const isToday = date === today;
                                const isPastTime =
                                    isToday && convertToMinutes(slot) <= getCurrentMinutes();

                                const isDisabled = isBooked || isPastTime;

                                return (
                                    <button
                                        key={slot}
                                        disabled={isDisabled}
                                        onClick={() => !isDisabled && setSelectedTime(slot)}
                                        className={`
        px-4 py-2 rounded-md border text-sm transition
        ${selectedTime === slot && !isDisabled
                                                ? "bg-[#10b5cb] text-white border-[#10b5cb]"
                                                : isBooked
                                                    ? "bg-red-200 text-red-700 border-red-300 cursor-not-allowed"
                                                    : isPastTime
                                                        ? "bg-gray-200 text-gray-500 border-gray-300 cursor-not-allowed"
                                                        : "hover:bg-gray-100"
                                            }
      `}
                                    >
                                        {isBooked
                                            ? `${slot} (Booked)`
                                            : isPastTime
                                                ? `${slot} (Expired)`
                                                : slot}
                                    </button>
                                );
                            })}

                        </div>
                    </div>

                    {/* Summary */}
                    <div className="rounded-lg border shadow-lg p-6 bg-gradient-to-br from-[#10b5cb]/10 to-[#f2805a]/10 border-[#10b5cb]/20">
                        <h3 className="text-lg font-semibold mb-4">Booking Summary</h3>

                        <div className="space-y-3 mb-6">
                            <div className="flex justify-between">
                                <span className="text-gray-500">Doctor</span>
                                <span className="font-medium">{doctor.fullName}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-gray-500">Date</span>
                                <span className="font-medium">{date || "Not selected"}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-gray-500">Time</span>
                                <span className="font-medium">
                                    {selectedTime || "Not selected"}
                                </span>
                            </div>

                            <div className="flex justify-between pt-3 border-t">
                                <span className="font-semibold">Consultation Fee</span>
                                <span className="text-2xl font-bold text-[#10b5cb]">
                                    ${doctor.fees}
                                </span>
                            </div>
                        </div>

                        <button
                            onClick={handleBooking}
                            disabled={
                                !date ||
                                !selectedTime ||
                                !isUserLoggedIn() ||
                                isAdminUser() ||
                                isDoctorLoggedIn()
                            }
                            className={`w-full h-11 rounded-md flex items-center justify-center gap-2 text-white
        ${!date || !selectedTime || !isUserLoggedIn() || isAdminUser()
                                    ? "bg-gray-400 cursor-not-allowed"
                                    : "bg-[#10b5cb] hover:bg-[#0da7bb]"
                                }`}
                        >
                            <Calendar className="h-5 w-5" />
                            Confirm Booking
                        </button>

                        {/* Admin Warning */}
                        {isAdminUser() && isUserLoggedIn() && (
                            <p className="text-sm text-orange-500 text-center mt-3">
                                ⚠ Admin accounts are not allowed to book appointments
                            </p>
                        )}

                        {/* Doctor Warning */}
                        {isDoctorLoggedIn() && (
                            <p className="text-sm text-blue-500 text-center mt-3">
                                ⚠ Doctors cannot book appointments
                            </p>
                        )}

                        {/* Not Logged In Warning */}
                        {!isUserLoggedIn() && !isDoctorLoggedIn() && (
                            <p className="text-sm text-red-500 text-center mt-3">
                                ⚠ Please login to book an appointment
                            </p>
                        )}


                        <p className="text-xs text-center text-gray-500 mt-4">
                            By booking, you agree to our Terms & Conditions
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookAppointment;
