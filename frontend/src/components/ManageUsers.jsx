import React, { useEffect, useState } from "react";
import axios from "axios";
import { User, Mail, Trash2 } from "lucide-react";
import { toast } from "react-toastify";

const ManageUsers = () => {
    const [users, setUsers] = useState([]);

    // Fetch all users
    const fetchUsers = async () => {
        try {
            const res = await axios.get("http://localhost:5000/super-admin/all-users");
            setUsers(res.data.data || []);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // Delete user
    const deleteUser = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/super-admin/delete-user/${id}`);
            toast.success("User deleted successfully!");
            fetchUsers();
        } catch (error) {
            toast.error("Error deleting user");
        }
    };

    return (
        <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#10b5cb] mb-6">
                Manage All Users
            </h2>

            <div className="space-y-5">
                {users.length === 0 && (
                    <p className="text-gray-600 text-lg">No users found.</p>
                )}

                {users.map((user) => (
                    <div
                        key={user._id}
                        className="bg-white border shadow-md p-4 sm:p-6 rounded-xl
                                   flex flex-col sm:flex-row sm:justify-between sm:items-center 
                                   gap-4"
                    >
                        {/* LEFT SECTION */}
                        <div className="flex items-center gap-4 w-full sm:w-auto">
                            {/* Profile Image */}
                            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gray-200 
                                            flex items-center justify-center 
                                            border-4 border-[#10b5cb]/20">
                                <User className="h-8 w-8 sm:h-10 sm:w-10 text-gray-500" />
                            </div>

                            <div className="text-center sm:text-left">
                                <h3 className="text-lg sm:text-xl font-semibold text-[#10b5cb]">
                                    {user.name}
                                </h3>

                                <p className="flex justify-center sm:justify-start items-center gap-2 text-gray-600 text-sm sm:text-base">
                                    <Mail className="w-4 h-4" />
                                    {user.email}
                                </p>
                            </div>
                        </div>

                        {/* RIGHT BUTTONS */}
                        <div className="flex w-full sm:w-auto">
                            <button
                                onClick={() => deleteUser(user._id)}
                                className="w-full sm:w-auto px-4 py-2 bg-red-500 text-white rounded-lg
                                           hover:bg-red-600 flex items-center justify-center gap-2"
                            >
                                <Trash2 className="w-5 h-5" />
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ManageUsers;
