
const express = require("express");

const router = express.Router();
const upload = require("../middleware/uploadMiddleware");
const {
    protect,
    authorizeRoles
} = require("../middleware/authMiddleware");

const {
    submitTextQuestion,submitImageQuestion,getMyQuestions,confirmQuestion,solveQuestion
} = require("../controllers/questionController");

// Submit a text-based question (students only)
router.post(
    "/",
    protect,
    authorizeRoles("student"),
    submitTextQuestion
);
// Submit an image-based question (students only)
router.post(
    "/image",
    protect,
    authorizeRoles("student"),
    upload.single("image"),
    submitImageQuestion
);
// Get all questions belonging to the logged-in student
router.get(
    "/my-questions",
    protect,
    authorizeRoles("student"),
    getMyQuestions
);
// Confirm corrected OCR text (students only)
router.patch(
    "/:questionId/confirm",
    protect,
    authorizeRoles("student"),
    confirmQuestion
);
// Solve a submitted question (students only)
router.post(
    "/:questionId/solve",
    protect,
    authorizeRoles("student"),
    solveQuestion
);
module.exports = router;
