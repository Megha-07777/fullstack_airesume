
const parseAIResponse = require("../utils/parseAIResponse");

let geminiClient = null;

const getGeminiClient = async () => {
    if (geminiClient) return geminiClient;

    if (!process.env.GEMINI_API_KEY) {
        throw new Error("Gemini API key is missing from backend configuration.");
    }

    const { GoogleGenAI } = await import("@google/genai");

    geminiClient = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY
    });

    return geminiClient;
};

const wait = (milliseconds) =>
    new Promise(resolve => setTimeout(resolve, milliseconds));

const generateResume = async (prompt) => {
    if (!prompt || typeof prompt !== "string") {
        throw new Error("A valid resume prompt is required.");
    }

    const ai = await getGeminiClient();

    const maxAttempts = 3;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            console.log(`Gemini generation attempt ${attempt}/${maxAttempts}`);

            const response = await ai.models.generateContent({
                model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
                contents: prompt,
                config: {
                    temperature: 0.3,
                    maxOutputTokens: 8192,
                    responseMimeType: "application/json"
                }
            });

            const responseText = response.text;

            if (!responseText) {
                throw new Error("Gemini returned an empty response.");
            }

            const generatedResume = parseAIResponse(responseText);

            console.log("Gemini successfully generated a resume.");

            return generatedResume;

        } catch (error) {
            console.error("Gemini Error:", error.message);

            const isTemporaryError =
                error.status === 503 ||
                error.status === 429 ||
                error.status === 500 ||
                error.message.includes("UNAVAILABLE") ||
                error.message.includes("high demand") ||
                error.message.includes("RESOURCE_EXHAUSTED");

            if (!isTemporaryError || attempt === maxAttempts) {
                if (isTemporaryError) {
                    throw new Error(
                        "Gemini is currently busy. Please try generating your resume again in a few minutes."
                    );
                }

                throw new Error(
                    error.message || "Gemini could not generate the resume."
                );
            }

            await wait(attempt * 3000);
        }
    }
};

module.exports = {
    generateResume,
    parseAIResponse
};
