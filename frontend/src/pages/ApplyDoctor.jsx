import React, { useState } from "react";
import { Stethoscope, ArrowRight, Upload } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ApplyDoctor = () => {
    const [form, setForm] = useState({
        fullName: "",
        email: "",
        phone: "",
        specialization: "",
        experience: "",
        licenseNumber: "",
        qualifications: "",
        bio: "",
        fees: "",
        startTime: "",
        endTime: "",
    });

    const [doctorImageFile, setDoctorImageFile] = useState(null);
    const [preview, setPreview] = useState("");
    const [loading, setLoading] = useState(false);

    // 🔥 MODAL STATE
    const [modal, setModal] = useState({
        show: false,
        type: "success", // success | error
        message: "",
    });

    const navigate = useNavigate();

    const cloud = "ddlvy9tcc";
    const preset = "mediCare";

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        setDoctorImageFile(file);
        setPreview(URL.createObjectURL(file));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // TIME VALIDATION
        if (form.startTime >= form.endTime) {
            setModal({
                show: true,
                type: "error",
                message: "End time must be greater than Start time.",
            });
            return;
        }

        if (!doctorImageFile) {
            setModal({
                show: true,
                type: "error",
                message: "Please upload your profile photo.",
            });
            return;
        }

        setLoading(true);

        try {
            // Upload image
            const formData = new FormData();
            formData.append("file", doctorImageFile);
            formData.append("upload_preset", preset);

            const cloudinaryRes = await axios.post(
                `https://api.cloudinary.com/v1_1/${cloud}/image/upload`,
                formData
            );

            const imageUrl = cloudinaryRes.data.secure_url;

            // Submit form
            const res = await axios.post(
                "http://localhost:5000/doctor/apply-doctor",
                { ...form, imageUrl }
            );

            if (res.data.success) {
                setModal({
                    show: true,
                    type: "success",
                    message: "Your request will be reviewed within 24 hours.",
                });

                // Reset form
                setForm({
                    fullName: "",
                    email: "",
                    phone: "",
                    specialization: "",
                    experience: "",
                    licenseNumber: "",
                    qualifications: "",
                    bio: "",
                    fees: "",
                    startTime: "",
                    endTime: "",
                });
                setPreview("");
                setDoctorImageFile(null);
            } else {
                setModal({
                    show: true,
                    type: "error",
                    message: res.data.message || "Application submission failed.",
                });
            }
        } catch (error) {
            setModal({
                show: true,
                type: "error",
                message: "Something went wrong. Please try again later.",
            });
        }

        setLoading(false);
    };

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto">

                {/* HEADER */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 mb-4 p-3 bg-[#10b5cb]/10 rounded-full">
                        <Stethoscope className="h-8 w-8 text-[#10b5cb]" />
                    </div>

                    <h1 className="text-4xl font-bold mb-4">
                        Apply as a{" "}
                        <span className="bg-gradient-to-r from-[#10b5cb] to-[#f2805a] bg-clip-text text-transparent">
                            Doctor
                        </span>
                    </h1>

                    <p className="text-gray-500 text-lg">
                        Join our network of skilled and verified health professionals.
                    </p>
                </div>

                {/* FORM */}
                <div className="rounded-xl bg-white border shadow-lg p-8 lg:p-10">
                    <form className="space-y-10" onSubmit={handleSubmit}>

                        {/* INPUT GRID */}
                        <div className="grid md:grid-cols-2 gap-6">
                            {[
                                ["Full Name", "fullName", "Dr. John Doe"],
                                ["Email", "email", "doctor@example.com"],
                                ["Phone", "phone", "+91 9876543210"],
                            ].map(([label, key, placeholder]) => (
                                <div key={key} className="space-y-2">
                                    <label className="text-sm font-medium">{label} *</label>
                                    <input
                                        required
                                        className="h-10 w-full rounded-md border px-3 py-2"
                                        value={form[key]}
                                        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                                        placeholder={placeholder}
                                    />
                                </div>
                            ))}

                            {/* SPECIALIZATION */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Specialization *</label>
                                <select
                                    required
                                    className="h-10 w-full rounded-md border px-3 py-2"
                                    value={form.specialization}
                                    onChange={(e) =>
                                        setForm({ ...form, specialization: e.target.value })
                                    }
                                >
                                    <option value="">Select specialization</option>
                                    <option>Cardiologist</option>
                                    <option>Dermatologist</option>
                                    <option>Neurologist</option>
                                    <option>Pediatrician</option>
                                    <option>Psychiatrist</option>
                                    <option>Orthopedic</option>
                                    <option>Gynecologist</option>
                                    <option>ENT Specialist</option>
                                    <option>General Physician</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium">Experience *</label>
                                <input
                                    type="number"
                                    required
                                    className="h-10 w-full rounded-md border px-3 py-2"
                                    value={form.experience}
                                    onChange={(e) =>
                                        setForm({ ...form, experience: e.target.value })
                                    }
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium">License Number *</label>
                                <input
                                    required
                                    className="h-10 w-full rounded-md border px-3 py-2"
                                    value={form.licenseNumber}
                                    onChange={(e) =>
                                        setForm({ ...form, licenseNumber: e.target.value })
                                    }
                                />
                            </div>
                        </div>

                        {/* QUALIFICATIONS */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Qualifications *</label>
                            <textarea
                                rows={3}
                                className="w-full rounded-md border px-3 py-2"
                                value={form.qualifications}
                                onChange={(e) =>
                                    setForm({ ...form, qualifications: e.target.value })
                                }
                            />
                        </div>

                        {/* BIO */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Professional Bio</label>
                            <textarea
                                rows={4}
                                className="w-full rounded-md border px-3 py-2"
                                value={form.bio}
                                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                            />
                        </div>

                        {/* TIME */}
                        <div className="grid md:grid-cols-2 gap-4">
                            <input
                                type="time"
                                required
                                className="h-10 w-full rounded-md border px-3 py-2"
                                value={form.startTime}
                                onChange={(e) =>
                                    setForm({ ...form, startTime: e.target.value })
                                }
                            />
                            <input
                                type="time"
                                required
                                className="h-10 w-full rounded-md border px-3 py-2"
                                value={form.endTime}
                                onChange={(e) =>
                                    setForm({ ...form, endTime: e.target.value })
                                }
                            />
                        </div>

                        {/* FEES + IMAGE */}
                        <div className="grid md:grid-cols-2 gap-6">
                            <input
                                type="number"
                                required
                                className="h-10 w-full rounded-md border px-3 py-2"
                                placeholder="Consultation Fees"
                                value={form.fees}
                                onChange={(e) => setForm({ ...form, fees: e.target.value })}
                            />

                            <label className="cursor-pointer bg-[#10b5cb] text-white px-4 py-2 rounded-md flex items-center gap-2 w-fit">
                                <Upload className="h-4 w-4" />
                                Upload Photo
                                <input type="file" hidden accept="image/*" onChange={handleImageUpload} />
                            </label>

                            {preview && (
                                <img src={preview} className="w-20 h-20 rounded-md border object-cover" />
                            )}
                        </div>

                        {/* SUBMIT */}
                        <button
                            disabled={loading}
                            className={`w-full h-11 rounded-md flex items-center justify-center gap-2 text-white
                ${loading ? "bg-gray-400" : "bg-[#10b5cb] hover:bg-[#0da7bb]"}`}
                        >
                            {loading && (
                                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            )}
                            {loading ? "Submitting..." : "Submit Application"}
                            <ArrowRight className="h-5 w-5" />
                        </button>

                    </form>
                </div>
            </div>

            {/* MODAL */}
            {modal.show && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center px-4">
                    <div className="bg-white rounded-xl max-w-md w-full p-6 text-center shadow-xl">

                        <div
                            className={`mx-auto mb-4 w-14 h-14 flex items-center justify-center rounded-full
              ${modal.type === "success" ? "bg-green-100" : "bg-red-100"}`}
                        >
                            {modal.type === "success" ? "✔" : "✖"}
                        </div>

                        <h2 className="text-xl font-semibold mb-2">
                            {modal.type === "success" ? "Application Submitted" : "Submission Failed"}
                        </h2>

                        <p className="text-gray-500 mb-6">{modal.message}</p>

                        {modal.type === "success" ? (
                            <button
                                onClick={() => navigate("/")}
                                className="w-full bg-[#10b5cb] text-white py-2 rounded-md"
                            >
                                Go Home
                            </button>
                        ) : (
                            <button
                                onClick={() => setModal({ ...modal, show: false })}
                                className="w-full bg-red-500 text-white py-2 rounded-md"
                            >
                                Try Again
                            </button>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ApplyDoctor;
