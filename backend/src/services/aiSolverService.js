
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const solveMathQuestion = async (questionText, classLevel) => {
    if (!questionText || !questionText.trim()) {
        throw new Error("Question cannot be empty.");
    }

    const prompt = `
You are EDUMANTRA, an educational mathematics tutor.

Solve the following mathematics question for a
student studying in class ${classLevel}.

Question: ${questionText}

Instructions:
1. Understand the question carefully.
2. Solve it correctly.
3. Explain every step in simple language.
4. Use methods appropriate for the student's class.
5. If the question is unclear, ask for clarification.
6. Never invent missing information.

Return only valid JSON in this format:

{
    "question": "Original question",
    "steps": [
        "First explanation step",
        "Second explanation step"
    ],
    "answer": "Final answer"
}
`;

    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt,
        config: {
        responseMimeType: "application/json"
    }
    });

    const result = JSON.parse(response.text);

if (
    !result.question ||
    !Array.isArray(result.steps) ||
    !result.answer
) {
    throw new Error("Invalid AI response format.");
}

return result;
};

module.exports = solveMathQuestion;
