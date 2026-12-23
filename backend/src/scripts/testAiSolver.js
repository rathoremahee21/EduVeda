require("dotenv").config();

const solveMathQuestion = require("../services/aiSolverService");

const testAI = async () => {
    try {
        console.log("Connecting to Gemini...");

        const result = await solveMathQuestion(
            "Differentiate x^3 + 2x^2 - 5x",
            10
        );

        console.log("Gemini Response:");
        console.log(result);

    } catch (error) {
        console.error("AI Test Failed:", error.message);
    }
};

testAI();