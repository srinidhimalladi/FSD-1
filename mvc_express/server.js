
import express from "express";
import connectDB from "./config/db.js";
import patientRoutes from "./routes/patientRoutes.js";

const app = express();

app.use(express.json());

// Middleware
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

// Home route
app.get("/", (req, res) => {
    res.send("MVC Express Patients API is running");
});

// Patient routes
app.use("/patients", patientRoutes);

// Start application
const startServer = async () => {
    await connectDB();

    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });
};

startServer();
