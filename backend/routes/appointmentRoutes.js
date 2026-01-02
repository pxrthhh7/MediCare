const express = require("express");
const router = express.Router();
const Appointment = require("../models/appointment");
const Doctor = require("../models/doctor");
const nodemailer = require("nodemailer");
const DailyEarning = require("../models/DailyEarning");
const authMiddleware = require("../middlewares/authMiddleware");

// SEND EMAIL
const sendMail = async ({ email, subject, message }) => {
    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: "parthhadiyal4242@gmail.com",
                pass: "oholhywrpntuaeju"
            }
        });

        await transporter.sendMail({
            from: "parthhadiyal4242@gmail.com",
            to: email,
            subject,
            html: message
        });

        return true;
    } catch (error) {
        console.log("EMAIL ERROR:", error);
        return false;
    }
};

const bookingConfirmationTemplate = ({
    patientName,
    doctorName,
    date,
    time,
}) => {
    return `
    <h2>Hello ${patientName},</h2>

    <p>Your appointment has been 
      <b style="color:green;">BOOKED SUCCESSFULLY</b>.
    </p>

    <p><b>Doctor:</b> ${doctorName}</p>
    <p><b>Date:</b> ${date}</p>
    <p><b>Time:</b> ${time}</p>

    <p>
      ⏳ The doctor will review your appointment and 
      <b>approve or reject</b> it shortly.
    </p>

    <br/>

    <p>Thank you for choosing <b>MediCare</b>.</p>
  `;
};

// BOOK APPOINTMENT  (PREVENT DOUBLE BOOKING)

router.post("/book", authMiddleware, async (req, res) => {
    try {

        if (req.user.role === "admin") {
            return res.status(403).json({
                success: false,
                message: "Admin accounts cannot book appointments",
            });
        }

        if (req.user.role === "doctor") {
            return res.status(403).json({
                success: false,
                message: "Doctors cannot book appointments",
            });
        }

        const { doctorId, date, time } = req.body;

        const patientName = req.user.name;
        const patientEmail = req.user.email;

        if (!doctorId || !date || !time) {
            return res.json({
                success: false,
                message: "All fields are required",
            });
        }

        const doctor = await Doctor.findById(doctorId);
        if (!doctor) {
            return res.json({
                success: false,
                message: "Doctor not found",
            });
        }

        // ⏱ SLOT CHECK
        const existing = await Appointment.findOne({
            doctorId,
            date,
            time,
            status: { $ne: "rejected" },
        });

        if (existing) {
            return res.json({
                success: false,
                message: "This slot is already booked. Please choose another time.",
            });
        }

        const appointment = await Appointment.create({
            doctorId,
            patientName,
            patientEmail,
            date,
            time,
            fees: doctor.fees,
            status: "pending",
        });

        // 📧 EMAIL
        sendMail({
            email: patientEmail,
            subject: "Appointment Booked Successfully ✔",
            message: bookingConfirmationTemplate({
                patientName,
                doctorName: doctor.fullName,
                date,
                time,
            }),
        });

        res.json({
            success: true,
            message: "Appointment booked successfully!",
            data: appointment,
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Server Error",
        });
    }
});

// FETCH DOCTOR APPOINTMENTS
router.get("/doctor/:doctorId", async (req, res) => {
    try {
        const apps = await Appointment.find({ doctorId: req.params.doctorId })
            .sort({ createdAt: -1 });

        res.json(apps);
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
});

// UPDATE STATUS (approve / reject / completed)
router.put("/status/:id", async (req, res) => {
    try {
        const { status } = req.body;
        const app = await Appointment.findById(req.params.id);

        if (!app) {
            return res.json({ success: false, message: "Appointment not found" });
        }

        /* 🔐 ADD EARNING ONLY ON FIRST COMPLETION */
        if (status === "completed" && app.status !== "completed") {
            const today = new Date().toISOString().split("T")[0];

            await DailyEarning.findOneAndUpdate(
                { doctorId: app.doctorId, date: today },
                { $inc: { totalEarning: app.fees } },
                { upsert: true, new: true }
            );
        }

        app.status = status;
        await app.save();

        /* EMAIL NOTIFICATIONS */
        if (status === "approved") {
            await sendMail({
                email: app.patientEmail,
                subject: "Appointment Approved ✔",
                message: `<h2>Hello ${app.patientName},</h2>
                          <p>Your appointment has been 
                          <b style="color:green;">APPROVED</b>.</p>`,
            });
        }

        if (status === "rejected") {
            await sendMail({
                email: app.patientEmail,
                subject: "Appointment Rejected ❌",
                message: `<h2>Hello ${app.patientName},</h2>
                          <p>Your appointment has been 
                          <b style="color:red;">REJECTED</b>.</p>`,
            });
        }

        if (status === "completed") {
            await sendMail({
                email: app.patientEmail,
                subject: "Appointment Completed ✔",
                message: `<h2>Hello ${app.patientName},</h2>
                          <p>Your appointment is 
                          <b>COMPLETED</b>.</p>`,
            });
        }

        res.json({
            success: true,
            message: "Status updated successfully",
            data: app,
        });
    } catch (error) {
        console.log("STATUS UPDATE ERROR:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
});

// DELETE APPOINTMENT
router.delete("/delete/:id", async (req, res) => {
    try {
        await Appointment.findByIdAndDelete(req.params.id);

        res.json({ success: true, message: "Appointment deleted" });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
});

// GET BOOKED SLOTS (Convert to AM/PM)
router.get("/booked-slots/:doctorId", async (req, res) => {
    try {
        const { doctorId } = req.params;
        const { date } = req.query;

        if (!date) {
            return res.json({ success: false, message: "Date is required" });
        }

        const apps = await Appointment.find({
            doctorId,
            date,
            status: { $ne: "rejected" },
        });

        const convertToAMPM = (time24) => {
            let [h, m] = time24.split(":").map(Number);
            const period = h >= 12 ? "PM" : "AM";
            h = h % 12 || 12;
            return `${h}:${m.toString().padStart(2, "0")} ${period}`;
        };

        const bookedSlots = apps.map((a) => convertToAMPM(a.time));

        res.json({
            success: true,
            slots: bookedSlots,
        });
    } catch (error) {
        console.log("BOOKED SLOTS ERROR:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
});

// ADMIN – ALL APPOINTMENTS
router.get("/all", async (req, res) => {
    try {
        const apps = await Appointment.find().populate("doctorId");
        res.json({ success: true, data: apps });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
});

router.get("/doctor-daily-earning/:doctorId", async (req, res) => {
    try {
        const today = new Date().toISOString().split("T")[0];

        const earning = await DailyEarning.findOne({
            doctorId: req.params.doctorId,
            date: today,
        });

        res.json({
            success: true,
            totalEarning: earning ? earning.totalEarning : 0,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
});

module.exports = router;
