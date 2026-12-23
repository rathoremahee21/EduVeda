
const express = require("express");

const router = express.Router();

const {
    registerStudent,loginStudent,loginAdmin,getStudentProfile
} = require("../controllers/authController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");
// Student registration
router.post("/register", registerStudent);
router.post("/login", loginStudent);
router.post("/admin/login", loginAdmin);


router.get(
    "/profile",
    protect,
    authorizeRoles("student"),
    getStudentProfile
);
module.exports = router;
