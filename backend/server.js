
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const resumeRoutes = require("./routes/resumeRoutes");
const aiRoutes = require("./routes/aiRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Authentication Routes
app.use("/api/auth", authRoutes);

// Resume Routes
app.use("/api/resumes", resumeRoutes);

// AI Resume Routes
app.use("/api/ai", aiRoutes);

// Serve uploaded files
app.use("/uploads", express.static("uploads"));

// Test API
app.get("/", (req, res) => {
    res.send("ResumeAI Backend Server is Running!");
});

// Start server only after MongoDB connects
const startServer = async () => {
    try {
        await connectDB();

        console.log("Database Name:", require("mongoose").connection.name);

        const User = require("./models/User");
        const userCount = await User.countDocuments();

        console.log("Total Registered Users:", userCount);

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`ResumeAI Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server Startup Failed:", error.message);
        process.exit(1);
    }
};

startServer();
