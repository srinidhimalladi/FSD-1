
import express from "express";
import mongoose from "mongoose";
import Patient from "./models/Patient.js";

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

// GET: Display all patients
app.get("/patients", async (req, res) => {
    try {
        const patients = await Patient.find();
        res.json(patients);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET: Display patient by ID
app.get("/patients/:id", async (req, res) => {
    try {
        const patient = await Patient.findById(req.params.id);

        if (!patient) {
            return res.status(404).json({
                message: "Patient not found"
            });
        }

        res.json(patient);
    } catch (error) {
        res.status(400).json({ message: "Invalid patient ID" });
    }
});

// POST: Add a new patient
app.post("/patients", async (req, res) => {
    try {
        const patient = new Patient(req.body);
        const savedPatient = await patient.save();

        res.status(201).json({
            message: "Patient added successfully",
            data: savedPatient
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// PUT: Update patient
app.put("/patients/:id", async (req, res) => {
    try {
        const patient = await Patient.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!patient) {
            return res.status(404).json({
                message: "Patient not found"
            });
        }

        res.json({
            message: "Patient updated successfully",
            data: patient
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE: Delete patient
app.delete("/patients/:id", async (req, res) => {
    try {
        const patient = await Patient.findByIdAndDelete(
            req.params.id
        );

        if (!patient) {
            return res.status(404).json({
                message: "Patient not found"
            });
        }

        res.json({
            message: "Patient deleted successfully"
        });
    } catch (error) {
        res.status(400).json({ message: "Invalid patient ID" });
    }
});

// Connect MongoDB and start server
mongoose.connect("mongodb://127.0.0.1:27017/hospital")
    .then(() => {
        console.log("MongoDB connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    })
    .catch(error => {
        console.log("MongoDB connection failed:", error.message);
    });
