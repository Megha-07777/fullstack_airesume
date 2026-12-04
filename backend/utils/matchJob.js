const matchJob = (resumeText, jobDescription) => {

    const resume = resumeText.toLowerCase();
    const job = jobDescription.toLowerCase();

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
        "rest api",
        "mern stack"
    ];

    const skillPatterns = {
        "html": /\bhtml\s*(5)?\b/i,
        "css": /\bcss\s*(3)?\b/i,
        "javascript": /\bjavascript\b|\bjs\b/i,
        "node.js": /\bnode\s*\.?\s*js\b/i,
        "express.js": /\bexpress\s*\.?\s*js\b/i,
        "mongodb": /\bmongodb\b|\bmongo\s*db\b/i,
        "mysql": /\bmysql\b|\bmy\s*sql\b/i,
        "react": /\breact(?:\.js)?\b/i,
        "git": /\bgit\b/i,
        "github": /\bgithub\b/i,
        "problem solving": /\bproblem[\s-]+solving\b/i,
        "rest api": /\brest\s*api\b|\brestful\s*api\b/i
    };

    const findSkills = (text) => {
        return skillDatabase.filter(skill => {
            const pattern = skillPatterns[skill];

            if (pattern) {
                return pattern.test(text);
            }

            const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            const regex = new RegExp(
                `(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`,
                "i"
            );

            return regex.test(text);
        });
    };

    const resumeSkills = findSkills(resume);
    const requiredSkills = findSkills(job);

    const matchedSkills = requiredSkills.filter(skill =>
        resumeSkills.includes(skill)
    );

    const missingSkills = requiredSkills.filter(skill =>
        !resumeSkills.includes(skill)
    );

    const matchPercentage = requiredSkills.length === 0
        ? 0
        : Math.round(
            (matchedSkills.length / requiredSkills.length) * 100
        );

    let matchCategory;

    if (matchPercentage >= 80) {
        matchCategory = "Excellent Match";
    } else if (matchPercentage >= 60) {
        matchCategory = "Good Match";
    } else if (matchPercentage >= 40) {
        matchCategory = "Average Match";
    } else {
        matchCategory = "Low Match";
    }

    const suggestions = missingSkills.map(skill =>
        `Consider developing your ${skill} skills if relevant to your career goals.`
    );

    if (requiredSkills.length === 0) {
        suggestions.push(
            "The job description does not contain recognizable skills from the current skill database."
        );
    }

    return {
        matchPercentage,
        matchCategory,
        totalRequiredSkills: requiredSkills.length,
        matchedSkills,
        missingSkills,
        suggestions
    };
};

module.exports = matchJob;