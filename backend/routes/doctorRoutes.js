const express = require("express");
const router = express.Router();
const DoctorApplication = require("../models/doctorApplication");
const crypto = require("crypto");
const Doctor = require("../models/doctor");
const bcrypt = require("bcryptjs");
const nodemailer = require("nodemailer");
const jwt = require("jsonwebtoken");

router.post("/apply-doctor", async (req, res) => {
  try {
    const {
      imageUrl,
      fullName,
      email,
      phone,
      specialization,
      experience,
      licenseNumber,
      qualifications,
      bio,
      fees,
      startTime,
      endTime,
    } = req.body;

    // 1️⃣ Validate required fields
    if (
      !imageUrl ||
      !fullName ||
      !email ||
      !phone ||
      !specialization ||
      !experience ||
      !licenseNumber ||
      !qualifications ||
      !fees ||
      !startTime ||
      !endTime
    ) {
      return res.json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    // 2️⃣ CHECK: Already approved doctor (Doctor collection)
    const existingDoctor = await Doctor.findOne({
      $or: [{ email }, { licenseNumber }],
    });

    if (existingDoctor) {
      return res.json({
        success: false,
        message:
          "You are already an approved doctor. Please log in to your account.",
      });
    }

    // 3️⃣ CHECK: Already applied (DoctorApplication collection)
    const existingApplication = await DoctorApplication.findOne({
      $or: [{ email }, { licenseNumber }],
    });

    if (existingApplication) {
      return res.json({
        success: false,
        message:
          existingApplication.email === email
            ? "You have already applied with this email."
            : "This license number is already under review.",
      });
    }

    // 4️⃣ Save Doctor Application
    await DoctorApplication.create({
      imageUrl,
      fullName,
      email,
      phone,
      specialization,
      experience,
      licenseNumber,
      qualifications,
      bio,
      fees,
      startTime,
      endTime,
    });

    return res.json({
      success: true,
      message: "Doctor application submitted successfully!",
    });
  } catch (error) {
    console.log("Apply Doctor Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error. Try again later.",
    });
  }
});

router.get("/all-applications", async (req, res) => {
    try {
        const application = await DoctorApplication.find()

        res.json({
            success: true,
            data: application
        });

    } catch (error) {
        res.status(500).json({ success: false, message: "Server error" });
    }
})

router.post("/approve", async (req, res) => {
    try {
        const { doctorId } = req.body

        const doctorData = await DoctorApplication.findById(doctorId)

        if (!doctorData) return res.json({ success: false, message: "Doctor Not Exists !" });

        const generatePassword = () => {
            return crypto.randomBytes(6).toString("hex");
        };

        const randomPass = generatePassword()

        const hashedPassword = await bcrypt.hash(randomPass, 10)

        await Doctor.create({
            image: doctorData.imageUrl,
            fullName: doctorData.fullName,
            email: doctorData.email,
            phone: doctorData.phone,
            specialization: doctorData.specialization,
            experience: doctorData.experience,
            licenseNumber: doctorData.licenseNumber,
            qualifications: doctorData.qualifications,
            bio: doctorData.bio,
            fees: doctorData.fees,
            startTime: doctorData.startTime,
            endTime: doctorData.endTime,
            password: hashedPassword
        })

        const createNodeMailer = await nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: "parthhadiyal4242@gmail.com",
                pass: "oholhywrpntuaeju"
            }
        })

        createNodeMailer.sendMail({
            from: "parthhadiyal4242@gmail.com",
            to: doctorData.email,
            subject: "Doctor Application Status",
            text: `Hello ${doctorData.fullName} , Your doctor application was  approved. You password for login to your account is ${randomPass}. dont share it with anyone!`
        })

        await DoctorApplication.findByIdAndDelete(doctorId)

        res.json({
            success: true,
            message: "Application Approve successfully!",
        });

    } catch (error) {
        res.status(500).json({ success: false, message: "Server error" });
    }
})

router.delete("/reject", async (req, res) => {
    try {
        const { doctorId } = req.body;

        if (!doctorId) {
            return res.json({ success: false, message: "Doctor ID missing" });
        }

        const rejectedDoctor = await DoctorApplication.findById(doctorId);

        if (!rejectedDoctor) {
            return res.json({ success: false, message: "Doctor not found" });
        }

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: "parthhadiyal4242@gmail.com",
                pass: "oholhywrpntuaeju"
            }
        });

        await transporter.sendMail({
            from: "parthhadiyal4242@gmail.com",
            to: rejectedDoctor.email,
            subject: "Doctor Application Status",
            text: `Hello ${rejectedDoctor.fullName}, your doctor application was not approved. You can try applying again later.`,
        });

        await DoctorApplication.findByIdAndDelete(doctorId);

        res.json({ success: true, message: "Application Deleted & Email Sent!" });

    } catch (error) {
        console.log("Email error:", error);
        res.status(500).json({ success: false, message: "Failed to send email" });
    }
});

router.post("/doctor-login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const existingDoctor = await Doctor.findOne({ email });

        if (!existingDoctor) {
            return res.json({
                success: false,
                message: "Doctor not found!"
            });
        }

        const match = await bcrypt.compare(password, existingDoctor.password);

        if (!match) {
            return res.json({
                success: false,
                message: "Incorrect password!"
            });
        }

        const token = jwt.sign({ id: existingDoctor._id, role: "doctor", }, "doctorSecretKey", { expiresIn: "7d" });

        return res.json({
            success: true,
            message: "Login successful!",
            token,
            doctor: existingDoctor
        });

    } catch (error) {
        res.status(500).json({ success: false, message: "Server error" });
    }
});

router.post("/doctor-auto-login", async (req, res) => {
    try {
        const { token } = req.body;

        if (!token) return res.json({ loggedIn: false });

        const decoded = jwt.verify(token, "doctorSecretKey");

        const doctor = await Doctor.findById(decoded.id);

        if (!doctor) return res.json({ loggedIn: false });

        res.json({
            loggedIn: true,
            doctor
        });

    } catch (err) {
        return res.json({ loggedIn: false });
    }
});

router.post("/send-otp", async (req, res) => {
    try {
        const { email } = req.body;

        const doctor = await Doctor.findOne({ email });
        if (!doctor) return res.json({ success: false, message: "Email not found!" });

        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        doctor.otp = otp;
        doctor.otpExpires = Date.now() + 5 * 60 * 1000;
        await doctor.save();

        const createNodeMailer = await nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: "parthhadiyal4242@gmail.com",
                pass: "oholhywrpntuaeju"
            }
        })

        createNodeMailer.sendMail({
            from: "parthhadiyal4242@gmail.com",
            to: email,
            subject: "Reset Password OTP !",
            text: `Your OTP-(One Time Password) For Reset Password is ${otp}`
        })

        res.json({ success: true, message: "OTP sent successfully!" });

    } catch (err) {
        res.status(500).json({ success: false, message: "Server error" });
    }
});

router.post("/verify-otp", async (req, res) => {
    try {
        const { email, otp } = req.body;

        const doctor = await Doctor.findOne({ email });
        if (!doctor) {
            return res.json({ success: false, message: "User not found!" });
        }

        if (doctor.otp !== otp) {
            return res.json({ success: false, message: "Incorrect OTP!" });
        }

        if (Date.now() > doctor.otpExpires) {
            return res.json({ success: false, message: "OTP expired! Try again." });
        }

        doctor.otp = null;
        doctor.otpExpires = null;
        await doctor.save();

        return res.json({
            success: true,
            message: "OTP verified successfully!"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Server error!" });
    }
});

router.post("/reset-password", async (req, res) => {
    try {
        const { email, newPassword } = req.body;

        const doctor = await Doctor.findOne({ email });
        if (!doctor) {
            return res.json({ success: false, message: "User not found!" });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        doctor.password = hashedPassword;
        await doctor.save();

        res.json({
            success: true,
            message: "Password reset successful!"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Server error!" });
    }
});

router.get("/fetch-doctors", async (req, res) => {
    try {
        const doctors = await Doctor.find();

        res.json({
            success: true,
            doctorsData: doctors
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Server error" });
    }
});

// DELETE DOCTOR (Admin use)
router.delete("/delete/:id", async (req, res) => {
    try {
        const deletedDoctor = await Doctor.findByIdAndDelete(req.params.id);

        if (!deletedDoctor) {
            return res.json({ success: false, message: "Doctor not found!" });
        }

        res.json({
            success: true,
            message: "Doctor deleted successfully!",
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Server error" });
    }
});

// GET SINGLE DOCTOR PROFILE
router.get("/:id", async (req, res) => {
    try {
        const doctor = await Doctor.findById(req.params.id).select("-password");

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found",
            });
        }

        res.json({
            success: true,
            doctor,
        });
    } catch (error) {
        console.log("Fetch Doctor Error:", error);
        res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
});



module.exports = router;