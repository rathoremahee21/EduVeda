
const { createWorker } = require("tesseract.js");

const extractTextFromImage = async (imagePath) => {
    let worker;

    try {
        // 1. Create an English OCR worker
        worker = await createWorker("eng");

        // 2. Read the uploaded image
        const result = await worker.recognize(imagePath);

        // 3. Extract recognized text
        const extractedText = result.data.text;

        return extractedText.trim();

    } finally {
        // 4. Release OCR resources
        if (worker) {
            await worker.terminate();
        }
    }
};

module.exports = extractTextFromImage;
