const mongoose = require("mongoose");
const User = require("../models/user");
const bcrypt = require("bcryptjs");
const connectDB = require("../config/db");

connectDB();

async function createSuperAdmin() {
    try {
        const email = "superadmin@gmail.com";   
        const password = "super123";           

        const existing = await User.findOne({ email });
        if (existing) {
            console.log("Superadmin already exists!");
            process.exit(0);
        }

        const hashed = await bcrypt.hash(password, 10);

        await User.create({
            name: "Super Admin",
            email,
            password: hashed,
            role: "super-admin"
        });

        console.log("Superadmin created successfully!");
        process.exit(0);
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}

createSuperAdmin();
