import React from "react";
import Navbar from "../components/Navbar";
import {
    Stethoscope,
    Users,
    Award,
    Heart,
    Shield,
    Clock
} from "lucide-react";
import { motion } from "framer-motion";

const About = () => {

    /* ---------- Animations ---------- */
    const fadeUp = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.45, ease: "easeOut" }
        }
    };

    const fadeLeft = {
        hidden: { opacity: 0, x: -40 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.45, ease: "easeOut" }
        }
    };

    const fadeRight = {
        hidden: { opacity: 0, x: 40 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.45, ease: "easeOut" }
        }
    };

    const stagger = {
        visible: {
            transition: { staggerChildren: 0.08 }
        }
    };

    return (
        <div className="overflow-x-hidden">
            <Navbar />

            <div className="pt-20">

                {/* ================= HERO ================= */}
                <section className="relative py-20 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#10b5cb]/10 via-white to-[#f2805a]/10"></div>

                    <motion.div
                        variants={stagger}
                        initial="hidden"
                        animate="visible"
                        className="container mx-auto px-4 relative z-10 text-center max-w-3xl"
                    >
                        <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 bg-[#10b5cb]/10 rounded-full mb-6">
                            <Stethoscope className="h-5 w-5 text-[#10b5cb]" />
                            <span className="text-sm font-medium text-[#10b5cb]">
                                About MediCare
                            </span>
                        </motion.div>

                        <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-bold mb-6">
                            Transforming Healthcare,{" "}
                            <span className="bg-gradient-to-r from-[#10b5cb] to-[#f2805a] bg-clip-text text-transparent">
                                One Patient at a Time
                            </span>
                        </motion.h1>

                        <motion.p variants={fadeUp} className="text-lg text-gray-500 leading-relaxed">
                            We connect patients with trusted doctors, making healthcare
                            accessible, affordable, and convenient for everyone.
                        </motion.p>
                    </motion.div>
                </section>

                {/* ================= MISSION ================= */}
                <section className="py-16 bg-gray-50">
                    <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">

                        <motion.div variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
                            <p className="text-gray-500 mb-6 leading-relaxed">
                                To revolutionize healthcare accessibility by leveraging technology
                                and creating a seamless, secure platform for patients and doctors.
                            </p>

                            <div className="space-y-4">
                                {[
                                    "Easy online appointment booking",
                                    "Verified and experienced doctors",
                                    "Secure patient data management",
                                    "Affordable consultation fees"
                                ].map((text, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="h-5 w-5 rounded-full bg-[#10b5cb]/20 flex items-center justify-center">
                                            <div className="h-2 w-2 bg-[#10b5cb] rounded-full"></div>
                                        </div>
                                        <span className="text-gray-700">{text}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            variants={fadeRight}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="aspect-square rounded-3xl bg-gradient-to-br from-[#10b5cb]/20 to-[#f2805a]/20 flex items-center justify-center"
                        >
                            <div className="text-center p-8">
                                <Award className="h-24 w-24 text-[#10b5cb] mx-auto mb-4" />
                                <h3 className="text-2xl font-bold mb-2">Excellence in Healthcare</h3>
                                <p className="text-gray-500">
                                    Trusted by thousands of patients nationwide
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* ================= STATS ================= */}
                <section className="py-16">
                    <motion.div
                        variants={stagger}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6"
                    >
                        {[
                            ["10,000+", "Happy Patients"],
                            ["500+", "Expert Doctors"],
                            ["50+", "Specializations"],
                            ["98%", "Satisfaction Rate"]
                        ].map(([num, label], i) => (
                            <motion.div key={i} variants={fadeUp} className="text-center rounded-xl bg-gradient-to-br from-[#10b5cb]/5 to-[#f2805a]/5 p-6">
                                <p className="text-4xl font-bold bg-gradient-to-r from-[#10b5cb] to-[#f2805a] bg-clip-text text-transparent">
                                    {num}
                                </p>
                                <p className="text-gray-500 mt-2">{label}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </section>

                {/* ================= VALUES ================= */}
                <section className="py-16 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
                            <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
                            <p className="text-gray-500 max-w-2xl mx-auto">
                                Principles that guide everything we do
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                [Heart, "Patient-Centered Care"],
                                [Shield, "Trust & Privacy"],
                                [Users, "Expert Doctors"],
                                [Clock, "24/7 Availability"]
                            ].map(([Icon, title], i) => (
                                <motion.div
                                    key={i}
                                    variants={fadeUp}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-lg transition"
                                >
                                    <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[#10b5cb]/10 flex items-center justify-center">
                                        <Icon className="h-7 w-7 text-[#10b5cb]" />
                                    </div>
                                    <h3 className="font-semibold mb-2">{title}</h3>
                                    <p className="text-sm text-gray-500">
                                        Delivering quality healthcare with integrity and care.
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ================= LEADERSHIP TEAM ================= */}
                <section className="py-16 bg-gray-50">
                    <div className="container mx-auto px-4">

                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="text-center mb-12"
                        >
                            <h2 className="text-3xl font-bold mb-4">Leadership Team</h2>
                            <p className="text-gray-500 max-w-2xl mx-auto">
                                Meet the experts driving MediCare forward
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                { name: "Dr. Sarah Johnson", role: "Chief Medical Officer", dept: "Cardiology" },
                                { name: "Dr. Michael Chen", role: "Head of Operations", dept: "General Medicine" },
                                { name: "Dr. Emily Williams", role: "Patient Experience Lead", dept: "Pediatrics" }
                            ].map((leader, i) => (
                                <motion.div
                                    key={i}
                                    variants={fadeUp}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-lg transition"
                                >
                                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#10b5cb] to-[#f2805a] flex items-center justify-center">
                                        <Users className="h-12 w-12 text-white" />
                                    </div>
                                    <h3 className="text-xl font-semibold">{leader.name}</h3>
                                    <p className="text-[#10b5cb] text-sm font-medium">{leader.role}</p>
                                    <p className="text-gray-500 text-sm mt-1">{leader.dept}</p>
                                </motion.div>
                            ))}
                        </div>

                    </div>
                </section>

                {/* ================= CTA ================= */}
                <section className="py-20 bg-gradient-to-r from-[#10b5cb] to-[#f2805a] text-center">
                    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-white mb-4">
                            Ready to Experience Better Healthcare?
                        </h2>
                        <p className="text-white/90 mb-8 max-w-xl mx-auto">
                            Join thousands of patients who trust MediCare every day.
                        </p>

                        <div className="flex justify-center gap-4 flex-wrap">
                            <a href="/doctors" className="bg-white text-[#10b5cb] px-8 h-11 rounded-xl flex items-center justify-center font-semibold">
                                Find a Doctor
                            </a>
                            <a href="/signup" className="border border-white/40 text-white px-8 h-11 rounded-xl flex items-center justify-center hover:bg-white/20">
                                Create Account
                            </a>
                        </div>
                    </motion.div>
                </section>

            </div>
        </div>
    );
};

export default About;
