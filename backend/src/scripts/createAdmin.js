
require("dotenv").config();

const mongoose = require("mongoose");
const readline = require("readline/promises");
const bcrypt = require("bcryptjs");

const connectDB = require("../config/db");
const User = require("../models/User");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const createAdmin = async () => {
    try {
        await connectDB();

        const fullName = await rl.question("Enter admin name: ");
        const email = (await rl.question("Enter admin email: "))
            .trim()
            .toLowerCase();

        const password = await rl.question("Enter admin password: ");

        if (!fullName.trim() || !email || password.length < 8) {
            console.log("Invalid details. Password must be at least 8 characters.");
            return;
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            console.log("An account with this email already exists.");
            return;
        }

        const passwordHash = await bcrypt.hash(password, 12);

        await User.create({
            fullName: fullName.trim(),
            email,
            passwordHash,
            role: "admin"
        });

        console.log("Admin account created successfully!");

    } catch (error) {
        console.error("Admin creation failed:", error.message);
    } finally {
        rl.close();
        await mongoose.disconnect();
    }
};

createAdmin();
