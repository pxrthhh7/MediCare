import React, { useEffect, useState } from "react";
import DoctorsFilterBar from "../components/DoctorsFilterBar";
import SpecializationChips from "../components/SpecializationChips";
import DoctorCard from "../components/DoctorCard";
import Navbar from "../components/Navbar";
import axios from "axios";
import { useLocation } from "react-router-dom";


const Doctors = () => {

    const [selectedCategory, setSelectedCategory] = useState("All");
    const [search, setSearch] = useState("");

    const [doctorsData, setDoctorsData] = useState([])

    const location = useLocation();


    useEffect(() => {
        axios.get("http://localhost:5000/doctor/fetch-doctors")
            .then((res) => {
                setDoctorsData(res.data.doctorsData)
            })
            .catch((err) => {
                console.log(err)
            });
    }, [])

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const searchQuery = params.get("search");

        if (searchQuery) {
            setSearch(searchQuery);
        }
    }, [location.search]);


    // Filter Logic
    const filteredDoctors = doctorsData.filter((doc) => {
        const matchesCategory =
            selectedCategory === "All" ||
            doc.specialization.toLowerCase() === selectedCategory.toLowerCase();

        const matchesSearch =
            doc.fullName.toLowerCase().includes(search.toLowerCase()) ||
            doc.specialization.toLowerCase().includes(search.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    return (

        <div>
            <Navbar />
            <div className="pt-20">
                <div className="container mx-auto px-4 py-12">

                    {/* Page Title */}
                    <div className="mb-12">
                        <h1 className="text-4xl font-bold mb-4">Find Your Doctor</h1>
                        <p className="text-lg text-gray-500">
                            Browse through our list of verified and experienced healthcare professionals
                        </p>
                    </div>

                    {/* Filters */}
                    <DoctorsFilterBar search={search} setSearch={setSearch} />

                    {/* Categories */}
                    <SpecializationChips
                        selected={selectedCategory}
                        setSelected={setSelectedCategory}
                    />

                    {/* Count */}
                    <div className="mb-6">
                        <p className="text-gray-500">
                            Showing{" "}
                            <span className="font-semibold text-black">
                                {filteredDoctors.length}
                            </span>{" "}
                            doctors
                        </p>
                    </div>

                    {/* Cards */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredDoctors.map((doctor) => (
                            <DoctorCard key={doctor._id} doctor={doctor} />
                        ))}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Doctors;
