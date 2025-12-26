import React, { useEffect, useState } from "react";
import {
  Calendar,
  Clock,
  User,
  Mail,
  IndianRupee,
  Check,
  X,
  Trash2,
} from "lucide-react";
import axios from "axios";
import { toast } from "react-toastify";

const DoctorAppointments = ({ doctorId }) => {
  const [appointments, setAppointments] = useState([]);
  const [loadingId, setLoadingId] = useState(null);

  // Fetch Appointments
  const fetchAppointments = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/appointments/doctor/${doctorId}`
      );
      setAppointments(res.data || []);
    } catch {
      toast.error("Error fetching appointments");
    }
  };

  useEffect(() => {
    if (doctorId) fetchAppointments();
  }, [doctorId]);

  // Update Status
  const updateStatus = async (id, status) => {
    setLoadingId(id);
    try {
      await axios.put(
        `http://localhost:5000/appointments/status/${id}`,
        { status }
      );
      toast.success(`Marked as ${status}`);
      fetchAppointments();
    } catch {
      toast.error("Failed to update status");
    }
    setLoadingId(null);
  };

  // Delete Appointment
  const deleteAppointment = async (id) => {
    setLoadingId(id);
    try {
      await axios.delete(
        `http://localhost:5000/appointments/delete/${id}`
      );
      toast.success("Appointment deleted");
      fetchAppointments();
    } catch {
      toast.error("Delete failed");
    }
    setLoadingId(null);
  };

  // Filtering
  const pending = appointments.filter((a) => a.status === "pending");
  const approved = appointments.filter((a) => a.status === "approved");
  const rejected = appointments.filter((a) => a.status === "rejected");
  const completed = appointments.filter((a) => a.status === "completed");

  // Disabled Style
  const disabledStyle = (condition) =>
    condition
      ? "opacity-60 cursor-not-allowed"
      : "cursor-pointer hover:opacity-90";

  // Appointment Card
  const AppointmentCard = (app) => (
    <div
      key={app._id}
      className="
        bg-white border shadow p-6 rounded-xl
        flex flex-col md:flex-row
        md:justify-between md:items-center
        gap-6 w-full
      "
    >
      {/* LEFT INFO */}
      <div className="space-y-2 w-full">
        <h3 className="text-lg font-semibold flex items-center gap-2 text-[#10b5cb]">
          <User className="w-5 h-5 shrink-0" />
          {app.patientName}
        </h3>

        <p className="flex items-center gap-2 text-gray-600 text-sm">
          <Mail className="w-4 h-4 shrink-0" />
          {app.patientEmail}
        </p>

        <p className="flex items-center gap-2 text-gray-600 text-sm">
          <Calendar className="w-4 h-4 shrink-0" />
          {app.date}
        </p>

        <p className="flex items-center gap-2 text-gray-600 text-sm">
          <Clock className="w-4 h-4 shrink-0" />
          {app.time}
        </p>

        <p className="flex items-center gap-2 text-gray-700 text-sm">
          <IndianRupee className="w-4 h-4 shrink-0" />
          {app.fees}
        </p>

        <span
          className={`
            px-3 py-1 rounded-full text-sm font-semibold inline-block
            ${
              app.status === "pending"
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

      {/* RIGHT BUTTONS */}
      <div className="w-full md:w-auto flex flex-col gap-3 md:self-center">
        {/* Pending */}
        {app.status === "pending" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
            <button
              disabled={loadingId === app._id}
              onClick={() => updateStatus(app._id, "approved")}
              className={`
                px-4 py-2 rounded text-white bg-green-500
                w-full text-sm flex items-center justify-center gap-1
                ${disabledStyle(loadingId === app._id)}
              `}
            >
              <Check size={18} className="shrink-0" />
              <span>Approve</span>
            </button>

            <button
              disabled={loadingId === app._id}
              onClick={() => updateStatus(app._id, "rejected")}
              className={`
                px-4 py-2 rounded text-white bg-red-500
                w-full text-sm flex items-center justify-center gap-1
                ${disabledStyle(loadingId === app._id)}
              `}
            >
              <X size={18} className="shrink-0" />
              <span>Reject</span>
            </button>
          </div>
        )}

        {/* Approved */}
        {app.status === "approved" && (
          <button
            disabled={loadingId === app._id}
            onClick={() => updateStatus(app._id, "completed")}
            className={`
              px-4 py-2 rounded text-white bg-blue-500
              w-full md:w-auto text-sm
              ${disabledStyle(loadingId === app._id)}
            `}
          >
            Mark as Completed
          </button>
        )}

        {/* Delete */}
        {(app.status === "rejected" || app.status === "completed") && (
          <button
            disabled={loadingId === app._id}
            onClick={() => deleteAppointment(app._id)}
            className={`
              p-2 rounded-full text-white bg-red-500
              w-full md:w-10 md:h-10
              flex items-center justify-center
              ${disabledStyle(loadingId === app._id)}
            `}
          >
            <Trash2 size={18} className="shrink-0" />
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-10">
      <h2 className="text-3xl font-bold text-[#10b5cb]">
        All Appointments
      </h2>

      {appointments.length === 0 ? (
        <div className="text-center py-20">
          <h3 className="text-2xl font-semibold text-gray-500">
            No Appointments Found
          </h3>
        </div>
      ) : (
        <>
          {pending.length > 0 && (
            <Section title="Pending Appointments" color="text-yellow-600">
              {pending.map((app) => AppointmentCard(app))}
            </Section>
          )}

          {approved.length > 0 && (
            <Section title="Approved Appointments" color="text-green-700">
              {approved.map((app) => AppointmentCard(app))}
            </Section>
          )}

          {rejected.length > 0 && (
            <Section title="Rejected Appointments" color="text-red-600">
              {rejected.map((app) => AppointmentCard(app))}
            </Section>
          )}

          {completed.length > 0 && (
            <Section title="Completed Appointments" color="text-blue-700">
              {completed.map((app) => AppointmentCard(app))}
            </Section>
          )}
        </>
      )}
    </div>
  );
};

// Section Component
const Section = ({ title, color, children }) => (
  <div>
    <h3 className={`text-2xl font-semibold mb-4 ${color}`}>
      {title}
    </h3>
    <div className="space-y-4">{children}</div>
  </div>
);

export default DoctorAppointments;
