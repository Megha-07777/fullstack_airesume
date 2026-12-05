const express = require("express");
const router = express.Router();

const { generateResume } = require("../services/aiService");

const buildResumePrompt = (data) => {
    return `
You are an expert professional resume writer and ATS optimization specialist.

Create a polished, professional, ATS-friendly resume using ONLY the information provided.

CANDIDATE INFORMATION:
${JSON.stringify(data, null, 2)}

INSTRUCTIONS:
1. Create a professional summary.
2. Organize education in reverse chronological order.
3. Improve experience descriptions without inventing details.
4. Present projects professionally.
5. Organize technical skills clearly.
6. Include certifications accurately.
7. Use professional English.
8. Use ATS-friendly headings.
9. Never invent qualifications, dates, skills or achievements.
10. Tailor the resume to the job description if provided.

Return valid JSON only with this structure:

{
  "fullName": "",
  "contact": {
    "email": "",
    "phone": ""
  },
  "professionalSummary": "",
  "education": [],
  "experience": [],
  "technicalSkills": [],
  "projects": [],
  "certifications": []
}
`;
};

router.post("/generate", async (req, res) => {
    try {
        const {
            fullName,
            email,
            phone,
            education,
            skills,
            experience,
            projects,
            certifications,
            jobDescription
        } = req.body;

        if (!fullName || !fullName.trim()) {
            return res.status(400).json({
                success: false,
                message: "Full name is required."
            });
        }

        if (!skills || !skills.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter your technical skills."
            });
        }

        const resumeData = {
            fullName,
            email: email || "",
            phone: phone || "",
            education: Array.isArray(education) ? education : [],
            skills,
            experience: Array.isArray(experience) ? experience : [],
            projects: Array.isArray(projects) ? projects : [],
            certifications: Array.isArray(certifications)
                ? certifications
                : [],
            jobDescription: jobDescription || ""
        };

        const prompt = buildResumePrompt(resumeData);

        const generatedResume = await generateResume(prompt);

        return res.status(200).json({
            success: true,
            message: "Resume generated successfully.",
            resume: generatedResume
        });

    } catch (error) {
        console.error("AI Resume Error:", error.message);

        return res.status(503).json({
            success: false,
            message: error.message || "AI resume generation is currently unavailable."
        });
    }
});

module.exports = router;