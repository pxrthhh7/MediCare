import React from "react";
import Navbar from "../components/Navbar";
import {
  Stethoscope,
  ArrowRight,
  Search,
  Users,
  Award
} from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Home = () => {

  const navigate = useNavigate();
  const [heroSearch, setHeroSearch] = useState("");


  const fadeLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const fadeScale = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.9, ease: "easeOut" }
    }
  };

  const floatCard = {
    animate: {
      y: [0, -8, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };


  return (
    <div>
      <Navbar />

      <div className="pt-20">

        <section className="container mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* LEFT CONTENT */}
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              animate="visible"
              className="space-y-6"
            >


              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#10b5cb]/10 rounded-full">
                <Stethoscope className="h-4 w-4 text-[#10b5cb]" />
                <span className="text-sm font-medium text-[#10b5cb]">
                  Your Health, Our Priority
                </span>
              </div>

              {/* Heading */}
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Find & Book
                <span className="block bg-gradient-to-r from-[#10b5cb] to-[#f2805a] bg-clip-text text-transparent">
                  Top Doctors
                </span>
                Near You
              </h1>

              {/* Description */}
              <p className="text-lg text-gray-500 max-w-xl">
                Connect with experienced healthcare professionals. Book appointments instantly,
                manage your health records, and get quality care when you need it.
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">

                {/* Button 1 */}
                <a
                  href="/doctors"
                  className="inline-flex items-center justify-center gap-2 bg-[#10b5cb] text-white hover:bg-[#0da7bb] h-11 rounded-xl px-8 text-base font-medium transition"
                >
                  Find Doctors
                  <ArrowRight className="h-5 w-5" />
                </a>

                {/* Button 2 */}
                <a
                  href="/signup"
                  className="inline-flex border border-gray-200 items-center justify-center gap-2 bg-white hover:bg-[#f2805a] hover:text-white h-11 rounded-xl px-8 text-base font-medium transition"
                >
                  Create Account
                </a>
              </div>

              {/* Search Bar */}
              <div className="rounded-xl shadow-sm p-4 bg-white/50 border border-gray-200">
                <div className="flex gap-2 ">

                  {/* Input */}
                  <div className="relative flex-1 border border-gray-200 rounded-xl">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />

                    <input
                      value={heroSearch}
                      onChange={(e) => setHeroSearch(e.target.value)}
                      className="flex h-10 w-full rounded-xl bg-white px-3 py-2 pl-10
                                 text-base placeholder:text-gray-400
                                 focus:outline-none focus:ring-2 focus:ring-[#10b5cb]"
                      placeholder="Search doctors, specializations..."
                    />
                  </div>

                  {/* Search Button */}
                  <button
                    onClick={() => {
                      if (heroSearch.trim()) {
                        navigate(`/doctors?search=${encodeURIComponent(heroSearch)}`);
                      }
                    }}
                    className="bg-[#10b5cb] cursor-pointer text-white hover:bg-[#0da7bb] h-10 px-4 py-2 rounded-xl text-sm flex items-center gap-2 transition">
                    Search
                  </button>
                </div>
              </div>
            </motion.div>


            {/* RIGHT SIDE IMAGE + FLOATING CARDS */}
            <div className="relative">
              <motion.div
                variants={fadeScale}
                initial="hidden"
                animate="visible"
                className="relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-[#10b5cb]/20 to-[#f2805a]/20 p-8"
              >


                <img
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=600&fit=crop"
                  alt="Medical professionals"
                  className="rounded-2xl w-full h-full object-cover shadow-2xl"
                />

                {/* Bottom Left Stat */}
                <motion.div
                  variants={floatCard}
                  animate="animate"
                  className="rounded-xl shadow-sm absolute bottom-8 left-8 p-4 bg-white/95 backdrop-blur"
                >

                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-[#10b5cb]/10 rounded-xl">
                      <Users className="h-6 w-6 text-[#10b5cb]" />
                    </div>

                    <div>
                      <p className="text-2xl font-bold text-gray-900">50,000+</p>
                      <p className="text-sm text-gray-500">Happy Patients</p>
                    </div>
                  </div>
                </motion.div>

                {/* Top Right Stat */}
                <motion.div
                  variants={floatCard}
                  animate="animate"
                  transition={{ delay: 1 }}
                  className="rounded-xl shadow-sm absolute top-8 right-8 p-4 bg-white/95 backdrop-blur"
                >

                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-[#f2805a]/10 rounded-xl">
                      <Award className="h-6 w-6 text-[#f2805a]" />
                    </div>

                    <div>
                      <p className="text-2xl font-bold text-gray-900">500+</p>
                      <p className="text-sm text-gray-500">Expert Doctors</p>
                    </div>
                  </div>
                </motion.div>

              </motion.div>

            </div>

          </div>
        </section>

        {/* WHY CHOOSE US SECTION */}
        <section className="container mx-auto px-4 py-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Why Choose MediCare?
            </h2>

            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Experience healthcare booking that's simple, secure, and designed for you
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* CARD 1 */}
            <div className="rounded-lg bg-white shadow-sm p-6 
                    hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="p-3 bg-[#10b5cb]/10 rounded-xl w-fit mb-4">
                <svg xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-[#10b5cb]"
                  fill="none" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round"
                  viewBox="0 0 24 24">
                  <path d="M8 2v4" />
                  <path d="M16 2v4" />
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M3 10h18" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Easy Booking</h3>
              <p className="text-gray-500">Book appointments in seconds with our intuitive interface</p>
            </div>

            {/* CARD 2 */}
            <div className="rounded-lg bg-white shadow-sm p-6 
                    hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="p-3 bg-[#10b5cb]/10 rounded-xl w-fit mb-4">
                <svg xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-[#10b5cb]"
                  fill="none" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round"
                  viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>

              <h3 className="text-xl font-semibold mb-2">24/7 Access</h3>
              <p className="text-gray-500">
                Access your health records and book appointments anytime
              </p>
            </div>

            {/* CARD 3 */}
            <div className="rounded-lg bg-white shadow-sm p-6 
                    hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="p-3 bg-[#10b5cb]/10 rounded-xl w-fit mb-4">
                <svg xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-[#10b5cb]"
                  fill="none" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round"
                  viewBox="0 0 24 24">
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                </svg>
              </div>

              <h3 className="text-xl font-semibold mb-2">Secure & Private</h3>
              <p className="text-gray-500">
                Your health data is encrypted and completely secure
              </p>
            </div>

            {/* CARD 4 */}
            <div className="rounded-lg bg-white shadow-sm p-6 
                    hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="p-3 bg-[#10b5cb]/10 rounded-xl w-fit mb-4">
                <svg xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-[#10b5cb]"
                  fill="none" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round"
                  viewBox="0 0 24 24">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>

              <h3 className="text-xl font-semibold mb-2">Verified Doctors</h3>
              <p className="text-gray-500">
                All doctors are verified and highly qualified professionals
              </p>
            </div>

          </div>
        </section>

        {/* CTA SECTION */}
        <section className="container mx-auto px-4 py-20">
          <div className="rounded-3xl shadow-lg relative overflow-hidden 
                  bg-gradient-to-r from-[#10b5cb] to-[#f2805a] 
                  p-12 text-center">

            {/* Content */}
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Ready to Take Control of Your Health?
              </h2>

              <p className="text-lg text-white/90 mb-8">
                Join thousands of patients who trust MediCare for their healthcare needs.
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">

                {/* Browse Doctors */}
                <a
                  href="/doctors"
                  className="inline-flex items-center justify-center gap-2 
                     bg-white text-[#10b5cb] hover:bg-gray-100 
                     h-11 rounded-xl px-8 text-sm font-semibold shadow-md
                     transition"
                >
                  Browse Doctors
                </a>

                {/* Get Started */}
                <a
                  href="/signup"
                  className="inline-flex items-center justify-center gap-2 
                     h-11 rounded-xl px-8 text-sm font-semibold 
                     text-white border border-white/40 
                     hover:bg-white/20 transition"
                >
                  Get Started Free
                </a>
              </div>
            </div>

            {/* Soft Glow Effects */}
            <div className="absolute -top-20 -right-20 w-52 h-52 bg-white/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-20 -left-20 w-52 h-52 bg-white/20 rounded-full blur-3xl"></div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default Home;
