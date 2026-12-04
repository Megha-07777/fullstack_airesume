const express = require("express");

const router = express.Router();

// AI Resume Generation endpoint
router.post("/generate", async (req, res) => {
    try {
        const {
            fullName,
            education,
            skills,
            experience,
            projects,
            jobDescription
        } = req.body;

        if (!fullName || !skills) {
            return res.status(400).json({
                success: false,
                message: "Full name and skills are required."
            });
        }

        // AI provider integration will be added here.

        return res.status(501).json({
            success: false,
            message: "AI provider is not connected yet."
        });

    } catch (error) {
        console.error("AI Resume Error:", error);

        res.status(500).json({
            success: false,
            message: "Something went wrong."
        });
    }
});

module.exports = router;