
const express = require("express");
const cors = require("cors");
const dashboardRoutes = require("./routes/dashboardRoutes");
const adminRoutes = require("./routes/adminRoutes");
const authRoutes = require("./routes/authRoutes");
const questionRoutes = require("./routes/questionRoutes");
const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000"
}));

app.use(express.json());
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/questions", questionRoutes);
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
    next();
});

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "EDUMANTRA backend is running",
        status: "healthy"
    });
});

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API endpoint not found"
    });
});

app.use((err, req, res, next) => {
    console.error(err.message);

    res.status(500).json({
        success: false,
        message: "Internal server error"
    });
});

module.exports = app;
