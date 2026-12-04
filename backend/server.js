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

// Connect MongoDB
connectDB();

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

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});