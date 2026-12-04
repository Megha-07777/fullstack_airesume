const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        fileName: {
            type: String,
            required: true
        },

        filePath: {
            type: String,
            required: true
        },

        fileType: {
            type: String,
            required: true
        },

        extractedText: {
            type: String,
            default: ""
        },

        analysisScore: {
            type: Number,
            default: 0
        },

        analysis: {
            type: mongoose.Schema.Types.Mixed,
            default: null
        },

        uploadDate: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

const Resume = mongoose.model("Resume", resumeSchema);

module.exports = Resume;