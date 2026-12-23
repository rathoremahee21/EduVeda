
const User = require("../models/User");
const Question = require("../models/Question");

const getStudentDashboard = async (req, res, next) => {
    try {
        // Find the currently logged-in student
        const student = await User.findById(req.user.userId);

        if (!student || student.role !== "student") {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        // Count questions belonging only to this student
        const totalQuestions = await Question.countDocuments({
            studentId: student._id
        });

        const solvedQuestions = await Question.countDocuments({
            studentId: student._id,
            status: "solved"
        });

        const pendingQuestions = await Question.countDocuments({
            studentId: student._id,
            status: {
                $in: ["submitted", "ocr_pending", "review_required", "confirmed", "solving"]
            }
        });

        // Get the student's five most recent questions
        const recentQuestions = await Question.find({
            studentId: student._id
        })
            .sort({ createdAt: -1 })
            .limit(5)
            .select("questionText inputType status createdAt");

        return res.status(200).json({
            success: true,
            message: "Student dashboard fetched successfully",

            student: {
                id: student._id,
                fullName: student.fullName,
                email: student.email,
                classLevel: student.classLevel
            },

            statistics: {
                totalQuestions,
                solvedQuestions,
                pendingQuestions
            },

            recentQuestions
        });

    } catch (error) {
        next(error);
    }
};


const getAdminDashboard = async (req, res, next) => {
    try {
        // Count all registered students
        const totalStudents = await User.countDocuments({
            role: "student"
        });

        // Count all submitted questions
        const totalQuestions = await Question.countDocuments();

        // Count successfully solved questions
        const solvedQuestions = await Question.countDocuments({
            status: "solved"
        });

        // Count questions waiting for review
        const pendingReview = await Question.countDocuments({
            status: "review_required"
        });

        // Get the five most recent questions
        const recentQuestions = await Question.find()
            .sort({ createdAt: -1 })
            .limit(5)
            .populate("studentId", "fullName email")
            .select("questionText inputType status createdAt studentId");

        return res.status(200).json({
            success: true,
            message: "Admin dashboard fetched successfully",

            statistics: {
                totalStudents,
                totalQuestions,
                solvedQuestions,
                pendingReview
            },

            recentQuestions
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    getStudentDashboard,getAdminDashboard
};
