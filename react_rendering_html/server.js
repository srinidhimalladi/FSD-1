import express from "express";

const app = express();

app.set("view engine", "ejs");

app.get("/", (req, res) => {
    res.render("home", {
        title: "HTML Rendering",
        name: "Student",
        message: "Welcome to EJS!"
    });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});