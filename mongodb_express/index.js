
import express from "express";
import { ObjectId } from "mongodb";
import { connectDB, getDB } from "./db.js";

const app = express();

app.use(express.json());

// Middleware
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

// Home route
app.get("/", (req, res) => {
    res.send("MongoDB Express Patients API");
});

// GET all patients
app.get("/patients", async (req, res) => {
    try {
        const db = getDB();
        const patients = await db.collection("patients")
            .find()
            .toArray();

        res.json(patients);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET patient by ID
app.get("/patients/:id", async (req, res) => {
    try {
        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid ID" });
        }

        const db = getDB();

        const patient = await db.collection("patients")
            .findOne({ _id: new ObjectId(req.params.id) });

        if (!patient) {
            return res.status(404).json({
                message: "Patient not found"
            });
        }

        res.json(patient);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST new patient
app.post("/patients", async (req, res) => {
    try {
        const { name, age, disease } = req.body;

        if (!name || age == null || !disease ||
            !Number.isInteger(Number(age)) || Number(age) <= 0) {
            return res.status(400).json({
                message: "Enter valid name, age and disease"
            });
        }

        const db = getDB();

        const newPatient = {
            name,
            age: Number(age),
            disease
        };

        const result = await db.collection("patients")
            .insertOne(newPatient);

        res.status(201).json({
            message: "Patient added successfully",
            insertedId: result.insertedId
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PUT update patient
app.put("/patients/:id", async (req, res) => {
    try {
        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid ID" });
        }

        const { name, age, disease } = req.body;

        const updates = {};
        if (name !== undefined) updates.name = name;
        if (age !== undefined) updates.age = Number(age);
        if (disease !== undefined) updates.disease = disease;

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "Provide details to update"
            });
        }

        const db = getDB();

        const result = await db.collection("patients").updateOne(
            { _id: new ObjectId(req.params.id) },
            { $set: updates }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: "Patient not found"
            });
        }

        res.json({ message: "Patient updated successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE patient
app.delete("/patients/:id", async (req, res) => {
    try {
        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid ID" });
        }

        const db = getDB();

        const result = await db.collection("patients")
            .deleteOne({ _id: new ObjectId(req.params.id) });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: "Patient not found"
            });
        }

        res.json({ message: "Patient deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Connect database and start server
connectDB().then(() => {
    app.listen(3000, () => {
        console.log("Server running at http://localhost:3000");
    });
});
