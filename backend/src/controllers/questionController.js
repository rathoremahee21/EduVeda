
const Question = require("../models/Question");
const User = require("../models/User");
const extractTextFromImage = require("../services/ocrService");
//const solveLinearEquation = require("../services/solverService");
const solveMathQuestion = require("../services/aiSolverService");
const submitTextQuestion = async (req, res) => {
    try {
        const { questionText } = req.body;

        // 1. Validate question text
        if (!questionText || !questionText.trim()) {
            return res.status(400).json({
                success: false,
                message: "Question text is required"
            });
        }

        // 2. Find the authenticated student
        const student = await User.findOne({
            _id: req.user.userId,
            role: "student"
        });

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        // 3. Save the question in MongoDB
        const question = await Question.create({
            studentId: student._id,
            classLevel: student.classLevel,
            inputType: "text",
            questionText: questionText.trim(),
            status: "submitted"
        });

        // 4. Send successful response
        return res.status(201).json({
            success: true,
            message: "Question submitted successfully",
            question
        });

    } catch (error) {
        console.error("Question Submission Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to submit question"
        });
    }
};


const submitImageQuestion = async (req, res) => {
    try {
        // 1. Check whether an image was uploaded
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload an image."
            });
        }

        // 2. Find the authenticated student
        const student = await User.findOne({
            _id: req.user.userId,
            role: "student"
        });

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        // 3. Save the image question in MongoDB
        const question = await Question.create({
            studentId: student._id,
            classLevel: student.classLevel,
            inputType: "image",
            imagePath: req.file.path,
            status: "ocr_pending"
        });

        try {
            // 4. Extract text from the uploaded image
            const extractedText = await extractTextFromImage(
                req.file.path
            );

            // 5. Update the question with extracted text
            question.extractedText = extractedText;
            question.status = "review_required";

            await question.save();

            return res.status(201).json({
                success: true,
                message: "Image uploaded and text extracted successfully",
                question
            });

        } catch (ocrError) {
            console.error("OCR Error:", ocrError.message);

            question.status = "failed";
            await question.save();

            return res.status(500).json({
                success: false,
                message: "Image uploaded, but text extraction failed.",
                questionId: question._id
            });
        }

    } catch (error) {
        console.error("Image Question Submission Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to submit image question"
        });
    }
};


const getMyQuestions = async (req, res) => {
    try {
        const questions = await Question.find({
            studentId: req.user.userId
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            message: "Questions fetched successfully",
            count: questions.length,
            questions
        });

    } catch (error) {
        console.error("Fetch Questions Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch questions"
        });
    }
};


const confirmQuestion = async (req, res) => {
    try {
        const { confirmedText } = req.body;
        const { questionId } = req.params;

        if (!confirmedText || !confirmedText.trim()) {
            return res.status(400).json({
                success: false,
                message: "Confirmed question text is required."
            });
        }

        const question = await Question.findOne({
            _id: questionId,
            studentId: req.user.userId
        });

        if (!question) {
            return res.status(404).json({
                success: false,
                message: "Question not found."
            });
        }

        if (
    question.inputType !== "image" ||
    !["review_required", "confirmed"].includes(question.status)
) {
            return res.status(400).json({
                success: false,
                message: "This question cannot be confirmed."
            });
        }

        question.confirmedText = confirmedText.trim();
        question.status = "confirmed";

        await question.save();

        return res.status(200).json({
            success: true,
            message: "Question confirmed successfully.",
            question
        });

    } catch (error) {
        console.error("Question Confirmation Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to confirm question."
        });
    }
};

const solveQuestion = async (req, res) => {
    try {
        const { questionId } = req.params;

        const question = await Question.findOne({
            _id: questionId,
            studentId: req.user.userId
        });

        if (!question) {
            return res.status(404).json({
                success: false,
                message: "Question not found."
            });
        }

        let questionText;

        if (question.inputType === "image") {
            if (question.status !== "confirmed") {
                return res.status(400).json({
                    success: false,
                    message: "Please confirm the extracted question first."
                });
            }

            questionText = question.confirmedText;

        } else {
            questionText = question.questionText;
        }

       const solution = await solveMathQuestion(
    questionText,
    question.classLevel
);
        question.solution = solution;
        question.status = "solved";

        await question.save();

        return res.status(200).json({
            success: true,
            message: "Question solved successfully.",
            solution
        });

    } catch (error) {
        console.error("Question Solving Error:", error.message);

        return res.status(400).json({
            success: false,
            message: error.message || "Unable to solve question."
        });
    }
};


module.exports = {
    submitTextQuestion,
    submitImageQuestion,
    getMyQuestions,
    confirmQuestion,solveQuestion
};
