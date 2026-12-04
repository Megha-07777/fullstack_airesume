// RESUME ANALYSIS ENGINE

const analyzeResume = (resumeText) => {

    const text = resumeText.toLowerCase();

    // SKILL DATABASE
    const skillDatabase = [
        "javascript",
        "python",
        "java",
        "c++",
        "react",
        "node.js",
        "express.js",
        "mongodb",
        "mysql",
        "html",
        "css",
        "bootstrap",
        "php",
        "sql",
        "git",
        "github",
        "machine learning",
        "artificial intelligence",
        "data analysis",
        "excel",
        "communication",
        "leadership",
        "teamwork",
        "problem solving",
        "project management",
        "time management",
        "critical thinking",
        "adaptability",
        "rest api",
        "api",
        "mern stack"
    ];

    // IDENTIFY SKILLS
    const identifiedSkills = skillDatabase.filter(skill => {
        const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

        const regex = new RegExp(
            `(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`,
            "i"
        );

        return regex.test(text);
    });

    // CHECK RESUME SECTIONS
    const sections = [
        "education",
        "experience",
        "skills",
        "projects",
        "certifications",
        "summary"
    ];

    const foundSections = sections.filter(section =>
        text.includes(section)
    );

    const missingSections = sections.filter(section =>
        !text.includes(section)
    );

    // CHECK IMPORTANT KEYWORDS
    const importantKeywords = [
        "developed",
        "designed",
        "implemented",
        "managed",
        "created",
        "achieved",
        "responsible",
        "collaborated",
        "optimized",
        "improved"
    ];

    const foundKeywords = importantKeywords.filter(keyword =>
        text.includes(keyword)
    );

    const missingKeywords = importantKeywords.filter(keyword =>
        !text.includes(keyword)
    );

    // CALCULATE ATS SCORE
    let score = 0;

    // Skills score: 30 marks
    score += Math.min(identifiedSkills.length * 3, 30);

    // Sections score: 30 marks
    score += Math.min(foundSections.length * 5, 30);

    // Important keywords: 20 marks
    score += Math.min(foundKeywords.length * 2, 20);

    // Resume length score: 10 marks
    const wordCount = text.trim().split(/\s+/).length;

    if (wordCount >= 200) {
        score += 10;
    } else if (wordCount >= 100) {
        score += 5;
    }

    // Contact information score: 10 marks
    const hasEmail = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(text);

    const hasPhone = /\b\d{10}\b/.test(text);

    if (hasEmail) score += 5;
    if (hasPhone) score += 5;

    score = Math.min(score, 100);

    // RESUME STRENGTHS
    const strengths = [];

    if (identifiedSkills.length >= 5) {
        strengths.push("Good technical and professional skill coverage.");
    }

    if (foundSections.length >= 4) {
        strengths.push("Resume contains several important sections.");
    }

    if (foundKeywords.length >= 5) {
        strengths.push("Good use of action-oriented keywords.");
    }

    if (hasEmail && hasPhone) {
        strengths.push("Contact information is available.");
    }

    if (wordCount >= 200) {
        strengths.push("Resume contains sufficient text for analysis.");
    }

    // IMPROVEMENT SUGGESTIONS
    const suggestions = [];

    if (missingSections.length > 0) {
        suggestions.push(
            `Consider adding these sections if relevant: ${missingSections.join(", ")}.`
        );
    }

    if (identifiedSkills.length < 5) {
        suggestions.push(
            "Include more relevant technical and professional skills."
        );
    }

    if (missingKeywords.length > 0) {
        suggestions.push(
            `Consider using relevant action words where appropriate: ${missingKeywords.join(", ")}.`
        );
    }

    if (!hasEmail) {
        suggestions.push("Add a professional email address.");
    }

    if (!hasPhone) {
        suggestions.push("Add your contact phone number.");
    }

    if (wordCount < 200) {
        suggestions.push(
            "Consider adding relevant education, projects and experience details."
        );
    }

    if (suggestions.length === 0) {
        suggestions.push(
            "Continue tailoring your resume to the requirements of each job."
        );
    }

    // SCORE CATEGORY
    let scoreCategory;

    if (score >= 80) {
        scoreCategory = "Excellent";
    } else if (score >= 60) {
        scoreCategory = "Good";
    } else if (score >= 40) {
        scoreCategory = "Average";
    } else {
        scoreCategory = "Needs Improvement";
    }

    // RETURN ANALYSIS
    return {
        analysisScore: score,
        scoreCategory,
        totalWords: wordCount,
        skills: identifiedSkills,
        foundSections,
        missingSections,
        foundKeywords,
        missingKeywords,
        strengths,
        suggestions
    };

};

module.exports = analyzeResume;