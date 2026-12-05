const requiredFields = [
    "fullName",
    "professionalSummary",
    "education",
    "experience",
    "technicalSkills",
    "projects",
    "certifications"
];

const validateGeneratedResume = (resume) => {
    if (!resume || typeof resume !== "object") {
        throw new Error("Invalid AI resume response.");
    }

    for (const field of requiredFields) {
        if (!(field in resume)) {
            throw new Error(`Generated resume is missing: ${field}`);
        }
    }

    const arrayFields = [
        "education",
        "experience",
        "technicalSkills",
        "projects",
        "certifications"
    ];

    for (const field of arrayFields) {
        if (!Array.isArray(resume[field])) {
            throw new Error(`Invalid format for ${field}.`);
        }
    }

    return resume;
};

module.exports = validateGeneratedResume;