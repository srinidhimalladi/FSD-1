
import express from "express";
import mongoose from "mongoose";
import "dotenv/config";

import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(express.json());

// Middleware
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

// Home route
app.get("/", (req, res) => {
    res.send("MVC Authentication API is running");
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Connect database and start server
const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected successfully");

        app.listen(3000, () => {
            console.log("Server running on port 3000");
        });

    } catch (error) {
        console.log("Database connection failed:", error.message);
    }
};

startServer();
