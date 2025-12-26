import React from "react";
import { Search, SlidersHorizontal } from "lucide-react";

const DoctorsFilterBar = ({ search, setSearch }) => {
    return (
        <div className="mb-8 space-y-4">
            <div className="flex gap-4">

                {/* Search Input */}
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 
                                      h-5 w-5 text-gray-400" />

                    <input
                        className="h-10 w-full rounded-md border 
                                   border-[#e4e4e7]  
                                   px-3 py-2 pl-10 text-base 
                                   focus:ring-2 focus:ring-[#10b5cb] outline-none"
                        placeholder="Search by name or specialization..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>
        </div>
    );
};

export default DoctorsFilterBar;
