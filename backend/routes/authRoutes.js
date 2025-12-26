const express = require("express")
const router = express.Router()
const User = require("../models/user")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");

router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 1️⃣ Validate input
    if (!name || !email || !password) {
      return res.json({
        success: false,
        message: "All fields are required",
      });
    }

    // 2️⃣ Check existing user
    const exists = await User.findOne({ email });
    if (exists) {
      return res.json({
        success: false,
        message: "User already exists!",
      });
    }

    // 3️⃣ Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4️⃣ Create user
    await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // 5️⃣ SUCCESS RESPONSE (THIS FIXES YOUR TOAST ISSUE)
    return res.json({
      success: true,
      message: "Signup successful!",
    });

  } catch (error) {
    console.log("SIGNUP ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});


const SUPER_ADMIN_EMAIL = "superadmin@gmail.com";

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.json({
        success: false,
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.json({
        success: false,
        message: "User not found!",
      });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.json({
        success: false,
        message: "Incorrect password!",
      });
    }

    const token = jwt.sign(
      { id: user._id },
      "secret123",           // later move to .env
      { expiresIn: "7d" }
    );

    const isAdmin = user.email === SUPER_ADMIN_EMAIL;

    res.json({
      success: true,
      message: "Login successful",
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
      isAdmin,
    });

  } catch (error) {
    console.log("LOGIN ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

router.post("/auto-login", async (req, res) => {
    try {
        const { token } = req.body;

        if (!token) {
            return res.json({ loggedIn: false });
        }

        const decoded = jwt.verify(token, "secret123");

        const user = await User.findById(decoded.id).select("-password");

        const isAdmin = user.email === SUPER_ADMIN_EMAIL;

        res.json({ loggedIn: true, user, isAdmin });

    } catch (err) {
        res.json({ loggedIn: false });
    }
});

router.post("/send-otp", async (req, res) => {
    try {
        const { email } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.json({ success: false, message: "Email not found!" });

        if (user.role === "super-admin") {
            return res.json({
                success: false,
                message: "Super Admin cannot reset password."
            });
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        user.otp = otp;
        user.otpExpires = Date.now() + 5 * 60 * 1000;
        await user.save();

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

        const user = await User.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: "User not found!" });
        }

        if (user.role === "super-admin") {
            return res.json({
                success: false,
                message: "Super Admin cannot reset password."
            });
        }

        if (user.otp !== otp) {
            return res.json({ success: false, message: "Incorrect OTP!" });
        }

        if (Date.now() > user.otpExpires) {
            return res.json({ success: false, message: "OTP expired! Try again." });
        }

        user.otp = null;
        user.otpExpires = null;
        await user.save();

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
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: "User not found!" });
        }

        // Super admin cannot reset password
        if (user.role === "super-admin") {
            return res.json({
                success: false,
                message: "Super Admin cannot reset password."
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        user.password = hashedPassword;
        await user.save();

        res.json({
            success: true,
            message: "Password reset successful!"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Server error!" });
    }
});

module.exports = router;