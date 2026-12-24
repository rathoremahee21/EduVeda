const { GoogleGenAI } = require("@google/genai");
const fs = require("fs/promises");
const path = require("path");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const extractMathFromImage = async (imagePath) => {
    const imageBuffer = await fs.readFile(imagePath);

    const extension = path.extname(imagePath).toLowerCase();

    const mimeTypes = {
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg"
    };

    const mimeType = mimeTypes[extension];

    if (!mimeType) {
        throw new Error("Unsupported image format.");
    }

    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: [
            {
                role: "user",
                parts: [
                    {
                        text: `Transcribe the mathematical question
                        in this image exactly as written.

                        Preserve:
                        - Fractions and brackets
                        - Powers and subscripts
                        - Integration limits
                        - Trigonometric functions
                        - Variables and mathematical symbols

                        Use LaTeX for mathematical expressions.
                        Do not solve the question.
                        Do not invent missing symbols.
                        Return only the transcribed question.`
                    },
                    {
                        inlineData: {
                            mimeType: mimeType,
                            data: imageBuffer.toString("base64")
                        }
                    }
                ]
            }
        ]
    });

    const extractedText = response.text?.trim();

    if (!extractedText) {
        throw new Error("No question could be extracted.");
    }

    return extractedText;
};

module.exports = extractMathFromImage;