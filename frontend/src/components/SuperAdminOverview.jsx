import React, { useEffect, useState } from "react";
import axios from "axios";
import { Users, UserCheck, CalendarCheck, Stethoscope } from "lucide-react";

const SuperAdminOverview = () => {
    const [stats, setStats] = useState({
        totalDoctors: 0,
        pendingRequests: 0,
        totalAppointments: 0,
    });

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {
        try {
            const doctorsRes = await axios.get("http://localhost:5000/doctor/fetch-doctors");
            const requestsRes = await axios.get("http://localhost:5000/doctor/all-applications");
            const appointmentsRes = await axios.get("http://localhost:5000/appointments/all");

            setStats({
                totalDoctors: doctorsRes.data.doctorsData.length,
                pendingRequests: requestsRes.data.data.filter(doc => doc.status === "pending").length,
                totalAppointments: appointmentsRes.data.data.length,
            });

        } catch (error) {
            console.log("Stats fetch error:", error);
        }
    };

    const cards = [
        {
            title: "Total Doctors",
            value: stats.totalDoctors,
            icon: <Stethoscope className="h-8 w-8 text-[#10b5cb]" />,
            bg: "bg-[#10b5cb]/10 text-[#10b5cb]",
        },
        {
            title: "Pending Requests",
            value: stats.pendingRequests,
            icon: <UserCheck className="h-8 w-8 text-yellow-500" />,
            bg: "bg-yellow-100 text-yellow-600",
        },
        {
            title: "Total Appointments",
            value: stats.totalAppointments,
            icon: <CalendarCheck className="h-8 w-8 text-[#f2805a]" />,
            bg: "bg-[#f2805a]/10 text-[#f2805a]",
        },
    ];

    return (
        <div className="space-y-10">

            <h1 className="text-4xl font-bold text-[#10b5cb]">Dashboard Overview</h1>

            {/* Cards Grid */}
            <div className="grid md:grid-cols-3 gap-8">
                {cards.map((card, idx) => (
                    <div
                        key={idx}
                        className={`rounded-xl p-6 shadow-lg border flex items-center justify-between ${card.bg}`}
                    >
                        <div>
                            <h2 className="text-xl font-semibold">{card.title}</h2>
                            <p className="text-3xl font-bold mt-2">{card.value}</p>
                        </div>

                        <div className="p-3 bg-white rounded-xl shadow-md">
                            {card.icon}
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
};

export default SuperAdminOverview;
