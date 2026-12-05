const parseAIResponse = require("./utils/parseAIResponse");

const sampleResponse = JSON.stringify({
    fullName: "Alex Johnson",
    contact: {
        email: "alex@example.com",
        phone: "9876543210"
    },
    professionalSummary: "Motivated entry-level developer.",
    education: [],
    experience: [],
    technicalSkills: ["JavaScript", "React", "MySQL"],
    projects: [],
    certifications: []
});

try {
    const result = parseAIResponse(sampleResponse);

    console.log("Resume parser test successful!");
    console.log(JSON.stringify(result, null, 2));
} catch (error) {
    console.error("Resume parser test failed:", error.message);
}