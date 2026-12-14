
const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const jobRoutes = require("./routes/jobs");
const applicationRoutes = require("./routes/applications");
const profileRoutes = require("./routes/profile");
const adminAuth = require("./middleware/adminAuth");
const notificationRoutes = require("./routes/notifications.js");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post("/test-json", (req, res) => {
    console.log("TEST BODY:", req.body);

    res.json({
        received: req.body
    });
});

// Serve uploaded files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/notifications", notificationRoutes);
                                                  
                                                  
console.log("Auth:", typeof authRoutes);
console.log("Jobs:", typeof jobRoutes);
console.log("Applications:", typeof applicationRoutes);
console.log("Profile:", typeof profileRoutes);
console.log("Notifications:", typeof notificationRoutes);


// Test route
app.get("/api/test-applications", (req, res) => {
    res.json({ message: "Applications route is connected!" });
});

// MongoDB connection
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error.message);
    });

// Home route
app.get("/", (req, res) => {
    res.send("HeairX Backend is running!");
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
// Admin verification route
app.get("/api/admin/verify", adminAuth, (req, res) => {
    res.json({
        message: "Admin access granted",
        isAdmin: true,
        name: req.user.name,
        email: req.user.email
    });
});