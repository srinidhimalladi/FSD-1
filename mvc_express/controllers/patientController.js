
import Patient from "../models/Patient.js";

// Get all patients
export const getPatients = async (req, res) => {
    try {
        const patients = await Patient.find();
        res.json(patients);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get patient by ID
export const getPatientById = async (req, res) => {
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
};

// Add patient
export const addPatient = async (req, res) => {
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
};

// Update patient
export const updatePatient = async (req, res) => {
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
};

// Delete patient
export const deletePatient = async (req, res) => {
    try {
        const patient = await Patient.findByIdAndDelete(req.params.id);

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
};
