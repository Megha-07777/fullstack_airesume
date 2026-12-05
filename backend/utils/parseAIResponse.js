const validateGeneratedResume = require("./resumeValidator");

const parseAIResponse = (response) => {
    if (!response || typeof response !== "string") {
        throw new Error("AI response is empty or invalid.");
    }

    let cleanedResponse = response.trim();

    // Remove JSON markdown formatting if present
    cleanedResponse = cleanedResponse
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/\s*```$/, "");

    let parsedResume;

    try {
        parsedResume = JSON.parse(cleanedResponse);
    } catch (error) {
        throw new Error("AI returned an invalid JSON response.");
    }

    return validateGeneratedResume(parsedResume);
};

module.exports = parseAIResponse;