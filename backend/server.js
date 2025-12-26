const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');

const app = express()
app.use(cors())
app.use(express.json())
connectDB()

const authRoutes = require("./routes/authRoutes")
const doctorRotes = require("./routes/doctorRoutes")
const appointmentRoutes = require("./routes/appointmentRoutes");
const superAdminRoutes = require("./routes/superAdminRoutes")

app.use("/auth", authRoutes)
app.use("/doctor", doctorRotes)
app.use("/appointments", appointmentRoutes);
app.use("/super-admin", superAdminRoutes);

app.listen(5000, () => {
    console.log("Server is running...")
})