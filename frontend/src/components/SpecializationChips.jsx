import React from "react";

const categories = [
    "All",
    "Cardiologist",
    "Dermatologist",
    "Neurologist",
    "Pediatrician",
    "Psychiatrist",
    "Orthopedic",
    "Gynecologist",
    "ENT Specialist",
    "General Physician",
];

const SpecializationChips = ({ selected, setSelected }) => {
    return (
        <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
                <button
                    key={cat}
                    onClick={() => setSelected(cat)}
                    className={`px-4 py-2 text-sm rounded-full border font-semibold transition 
                        ${
                            selected === cat
                                ? "bg-[#10b5cb] text-white border-[#10b5cb]"
                                : "text-gray-700 border-[#e4e4e7] hover:bg-[#10b5cb]/10"
                        }
                    `}
                >
                    {cat}
                </button>
            ))}
        </div>
    );
};

export default SpecializationChips;
