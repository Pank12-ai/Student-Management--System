require("dotenv").config();

const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.email_user,
        pass: process.env.email_pass
    }
});
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const studentRoutes = require("./Routes/StudentRoutes");
const authRoutes = require("./Routes/authRoutes");
const aiRoutes = require("./Routes/aiRoutes");

const app = express();

// Middleware
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/ai", aiRoutes);
const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected");
    })
    .catch((err) => {
        console.log("MongoDB connection error:", err.message);
    });

// Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});