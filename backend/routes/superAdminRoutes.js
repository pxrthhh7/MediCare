const express = require("express");
const router = express.Router();
const User = require("../models/user");

// ⭐ GET ALL USERS
router.get("/all-users", async (req, res) => {
    try {
        const users = await User.find(
            { role: "patient" },        // only fetch patients
            { password: 0, otp: 0, otpExpires: 0 }  // hide sensitive fields
        ).sort({ createdAt: -1 });

        res.json({
            success: true,
            data: users
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
});


// ⭐ DELETE A USER
router.delete("/delete-user/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findByIdAndDelete(id);

        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }

        res.json({
            success: true,
            message: "User deleted successfully!"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
});

module.exports = router;
