
import express from "express";

const app = express();

app.use(express.json());

// Middleware
const logger = (req, res, next) => {
    console.log(req.method, req.url);
    next();
};

app.use(logger);

// Patients data
let patients = [
    { id: 1, name: "Ravi", age: 25, disease: "Fever" },
    { id: 2, name: "Priya", age: 30, disease: "Cold" }
];

// GET API
app.get("/patients", (req, res) => {
    res.json(patients);
});

// POST API
app.post("/patients", (req, res) => {
    const newPatient = {
        id: patients.length + 1,
        ...req.body
    };

    patients.push(newPatient);

    res.status(201).json({
        message: "Patient added successfully",
        data: newPatient
    });
});

// DELETE API
app.delete("/patients/:id", (req, res) => {
    const id = parseInt(req.params.id);

    patients = patients.filter(p => p.id !== id);

    res.json({
        message: "Patient deleted successfully"
    });
});

// Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
