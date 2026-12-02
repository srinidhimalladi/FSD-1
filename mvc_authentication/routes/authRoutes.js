
import express from "express";

import {
    register,
    login,
    getProfile
} from "../controllers/authController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Registration
router.post("/register", register);

// Login
router.post("/login", login);

// Protected profile
router.get("/profile", protect, getProfile);

export default router;
