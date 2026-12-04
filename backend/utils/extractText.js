const express = require("express");
const router = express.Router();

const multer = require("multer");
const path = require("path");
const fs = require("fs");

const Resume = require("../models/Resume");
const authMiddleware = require("../middleware/authMiddleware");

const extractText = require("../utils/extractText");
const analyzeResume = require("../utils/analyzeResume");
const matchJob = require("../utils/matchJob");

// UPLOAD DIRECTORY
const uploadDirectory = path.join(__dirname, "../uploads");

if (!fs.existsSync(uploadDirectory)) {
    fs.mkdirSync(uploadDirectory, { recursive: true });
}

// MULTER STORAGE
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDirectory);
    },

    filename: function (req, file, cb) {
        const uniqueName =
            Date.now() +
            "-" +
            Math.round(Math.random() * 1E9) +
            path.extname(file.originalname).toLowerCase();

        cb(null, uniqueName);
    }
});

// FILE FILTER
const fileFilter = (req, file, cb) => {
    const allowedExtensions = [".pdf", ".docx"];

    const extension = path.extname(file.originalname).toLowerCase();

    if (allowedExtensions.includes(extension)) {
        cb(null, true);
    } else {
        cb(new Error("Only PDF and DOCX files are allowed!"));
    }
};

// MULTER CONFIGURATION
const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

// UPLOAD AND ANALYZE RESUME
router.post(
    "/upload",
    authMiddleware,
    (req, res, next) => {
        upload.single("resume")(req, res, (err) => {
            if (err) {
                return res.status(400).json({
                    success: false,
                    message: err.message
                });
            }

            next();
        });
    },
    async (req, res) => {
        try {
            if (!req.file) {
                return res.status(400).json({
                    success: false,
                    message: "Please select a resume file."
                });
            }

            const fileType = path
                .extname(req.file.originalname)
                .replace(".", "")
                .toLowerCase();

            const extractedText = await extractText(
                req.file.path,
                fileType
            );

            // CHECK WHETHER HTML5 IS EXTRACTED
            const htmlDetected = /\bhtml\s*5?\b/i.test(extractedText);

            console.log(
                "HTML/HTML5 detected in extracted resume:",
                htmlDetected
            );

            const analysis = analyzeResume(extractedText);

            const newResume = new Resume({
                user: req.user.id,
                fileName: req.file.originalname,
                filePath: req.file.path,
                fileType,
                extractedText,
                analysisScore: analysis.analysisScore,
                analysis
            });

            await newResume.save();

            res.status(201).json({
                success: true,
                message: "Resume uploaded and analyzed successfully!",
                resume: {
                    id: newResume._id,
                    fileName: newResume.fileName,
                    fileType: newResume.fileType,
                    analysisScore: newResume.analysisScore,
                    analysis: newResume.analysis
                }
            });

        } catch (error) {
            console.error("Resume Upload Error:", error);

            if (req.file && fs.existsSync(req.file.path)) {
                fs.unlink(req.file.path, () => {});
            }

            res.status(500).json({
                success: false,
                message: error.message || "Resume analysis failed."
            });
        }
    }
);

// GET USER RESUMES
router.get("/my", authMiddleware, async (req, res) => {
    try {
        const resumes = await Resume.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: resumes.length,
            resumes
        });

    } catch (error) {
        console.error("Fetch Resumes Error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to fetch resumes."
        });
    }
});

// JOB DESCRIPTION MATCHING
router.post("/match/:id", authMiddleware, async (req, res) => {
    try {
        const { jobDescription } = req.body;

        if (!jobDescription || !jobDescription.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter a job description."
            });
        }

        const resume = await Resume.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found."
            });
        }

        if (!resume.extractedText) {
            return res.status(400).json({
                success: false,
                message: "This resume does not contain readable text."
            });
        }

        const result = matchJob(
            resume.extractedText,
            jobDescription
        );

        if (result.totalRequiredSkills === 0) {
            return res.status(400).json({
                success: false,
                message: "No recognizable skills found in the job description. Please enter a more detailed description."
            });
        }

        res.status(200).json({
            success: true,
            message: "Job description matching completed!",
            result
        });

    } catch (error) {
        console.error("Job Matching Error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to match job description."
        });
    }
});

// DELETE RESUME
router.delete("/:id", authMiddleware, async (req, res) => {
    try {
        const resume = await Resume.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found."
            });
        }

        const filePath = resume.filePath;

        await Resume.findByIdAndDelete(resume._id);

        if (filePath && fs.existsSync(filePath)) {
            fs.unlink(filePath, () => {});
        }

        res.status(200).json({
            success: true,
            message: "Resume deleted successfully!"
        });

    } catch (error) {
        console.error("Delete Resume Error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to delete resume."
        });
    }
});

module.exports = router;