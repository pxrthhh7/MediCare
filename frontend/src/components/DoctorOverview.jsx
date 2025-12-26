import React, { useEffect, useState } from "react";
import axios from "axios";
import {
    Calendar,
    Clock,
    CheckCircle,
    IndianRupee,
} from "lucide-react";

const DoctorOverview = ({ doctorId }) => {
    const [stats, setStats] = useState({
        total: 0,
        pending: 0,
        completed: 0,
        earnings: 0,
    });

    const fetchStats = async () => {
        const res = await axios.get(
            `http://localhost:5000/appointments/doctor/${doctorId}`
        );

        const appointments = res.data || [];

        setStats(prev => ({
            ...prev,
            total: appointments.length,
            pending: appointments.filter(a => a.status === "pending").length,
            completed: appointments.filter(a => a.status === "completed").length,
        }));
    };

    const fetchDailyEarning = async () => {
        const res = await axios.get(
            `http://localhost:5000/appointments/doctor-daily-earning/${doctorId}`
        );

        setStats(prev => ({
            ...prev,
            earnings: res.data.totalEarning,
        }));
    };

    useEffect(() => {
        if (doctorId) {
            fetchStats();
            fetchDailyEarning();
        }
    }, [doctorId]);

    return (
        <div className="space-y-8">

            <h2 className="text-3xl font-bold text-[#10b5cb]">
                Dashboard Overview
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                <StatCard title="Total Appointments" value={stats.total} icon={Calendar} />

                <StatCard
                    title="Pending"
                    value={stats.pending}
                    icon={Clock}
                    bg="bg-yellow-100"
                    color="text-yellow-600"
                />

                <StatCard
                    title="Completed"
                    value={stats.completed}
                    icon={CheckCircle}
                    bg="bg-green-100"
                    color="text-green-600"
                />

                <StatCard
                    title="Today's Earnings"
                    value={`₹ ${stats.earnings}`}
                    icon={IndianRupee}
                    bg="bg-blue-100"
                    color="text-blue-600"
                />

            </div>
        </div>
    );
};

const StatCard = ({
    title,
    value,
    icon: Icon,
    bg = "bg-[#10b5cb]/10",
    color = "text-[#10b5cb]",
}) => (
    <div className="bg-white border rounded-xl shadow p-6 flex items-center gap-4">
        <div className={`p-3 rounded-lg ${bg}`}>
            <Icon className={`w-6 h-6 ${color}`} />
        </div>
        <div>
            <p className="text-gray-500 text-sm">{title}</p>
            <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
        </div>
    </div>
);

export default DoctorOverview;
