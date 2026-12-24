const { GoogleGenAI, Type } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const solveMathQuestion = async (questionText, classLevel) => {
    if (!questionText || !questionText.trim()) {
        throw new Error("Question cannot be empty.");
    }

    const prompt = `
You are EduVeda, an educational mathematics tutor.

Solve the following mathematics question for a
student studying in class ${classLevel}.

Question: ${questionText}

Instructions:
1. Understand the question carefully.
2. Solve it correctly.
3. Explain every step in simple language.
4. Use methods appropriate for the student's class.
5. If the question is unclear, explain what is missing.
6. Never invent missing information.
7. Use plain mathematical notation in your response.
8. Do not use LaTeX commands or backslashes.
9. Use notation such as pi, x^2, sqrt(x), and sin(x).
10. Include all necessary intermediate steps.

Return the question, steps, and final answer.
`;

    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    question: {
                        type: Type.STRING
                    },
                    steps: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.STRING
                        }
                    },
                    answer: {
                        type: Type.STRING
                    }
                },
                required: [
                    "question",
                    "steps",
                    "answer"
                ]
            }
        }
    });

    let result;

    try {
        result = JSON.parse(response.text);
    } catch (error) {
        console.error("Gemini JSON Parsing Error:", error.message);
        throw new Error("Gemini returned an invalid solution format.");
    }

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