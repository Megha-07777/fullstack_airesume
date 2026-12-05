const fs = require("fs");
const path = require("path");

const mammoth = require("mammoth");
const { PDFParse } = require("pdf-parse");

// EXTRACT TEXT FROM PDF AND DOCX
const extractText = async (filePath, fileType) => {
    try {
        if (!filePath || !fs.existsSync(filePath)) {
            throw new Error("Resume file not found.");
        }

        const extension = (
            fileType || path.extname(filePath).replace(".", "")
        ).toLowerCase();

        let extractedText = "";

        // PDF EXTRACTION
        if (extension === "pdf") {
            const fileBuffer = await fs.promises.readFile(filePath);

            const parser = new PDFParse({
                data: fileBuffer
            });

            try {
                const result = await parser.getText();

                extractedText = result.text || "";

            } finally {
                await parser.destroy();
            }
        }

        // DOCX EXTRACTION
        else if (extension === "docx") {
            const result = await mammoth.extractRawText({
                path: filePath
            });

            extractedText = result.value || "";
        }

        else {
            throw new Error(
                "Unsupported file format. Please upload PDF or DOCX."
            );
        }

        extractedText = extractedText.trim();

        if (!extractedText) {
            throw new Error(
                "No readable text found. Please upload a text-based resume."
            );
        }

        console.log("Resume text extracted successfully.");
        console.log("Extracted characters:", extractedText.length);

        return extractedText;

    } catch (error) {
        console.error("Text Extraction Error:", error.message);
        throw error;
    }
};

module.exports = extractText;