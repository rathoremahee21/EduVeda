
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const registerStudent = async (req, res, next) => {
    try {
        const { fullName, email, password, classLevel } = req.body;

        // Check required fields
        if (!fullName || !email || !password || !classLevel) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            });
        }

        // Validate class
        const validClasses = [6, 7, 8, 9, 10, 11, 12];

        if (!validClasses.includes(Number(classLevel))) {
            return res.status(400).json({
                success: false,
                message: "Invalid class level"
            });
        }

        // Validate password length
        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters"
            });
        }

        // Check whether email already exists
        const existingUser = await User.findOne({
            email: email.toLowerCase().trim()
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email is already registered"
            });
        }

        // Hash the password
        const passwordHash = await bcrypt.hash(password, 12);

        // Create student account
        const newUser = await User.create({
            fullName,
            email: email.toLowerCase().trim(),
            passwordHash,
            classLevel: Number(classLevel),
            role: "student"
        });

        // Generate JWT token
        const token = jwt.sign(
            {
                userId: newUser._id,
                role: newUser.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || "1d"
            }
        );

        return res.status(201).json({
            success: true,
            message: "Student registered successfully",
            token,
            user: {
                id: newUser._id,
                fullName: newUser.fullName,
                email: newUser.email,
                classLevel: newUser.classLevel,
                role: newUser.role
            }
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email is already registered"
            });
        }

        next(error);
    }
};



const loginStudent = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Check required fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        // Find student by email and explicitly retrieve passwordHash
        const user = await User.findOne({
            email: email.toLowerCase().trim(),
            role: "student"
        }).select("+passwordHash");

        // Check whether student exists
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Compare entered password with stored hash
        const isMatch = await bcrypt.compare(
            password,
            user.passwordHash
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Generate JWT
        const token = jwt.sign(
            {
                userId: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || "1d"
            }
        );

        // Send successful response
        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                classLevel: user.classLevel,
                role: user.role
            }
        });

    } catch (error) {
        next(error);
    }
};
const loginAdmin = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const admin = await User.findOne({
            email: email.toLowerCase().trim(),
            role: "admin"
        }).select("+passwordHash");

        if (!admin) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            admin.passwordHash
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                userId: admin._id,
                role: admin.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || "1d"
            }
        );

        return res.status(200).json({
            success: true,
            message: "Admin login successful",
            token,
            user: {
                id: admin._id,
                fullName: admin.fullName,
                email: admin.email,
                role: admin.role
            }
        });

    } catch (error) {
        next(error);
    }
};

const getStudentProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.userId);

        if (!user || user.role !== "student") {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Student profile fetched successfully",
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                classLevel: user.classLevel,
                role: user.role
            }
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    registerStudent,loginStudent,loginAdmin,getStudentProfile};
