import React from "react";

function App() {
    const students = [
        { id: 1, name: "Sahithi", branch: "CSE" },
        { id: 2, name: "Rahul", branch: "ECE" },
        { id: 3, name: "Priya", branch: "IT" },
        { id: 4, name: "Arjun", branch: "CSE" },
        { id: 5, name: "Anjali", branch: "EEE" }
    ];

    return (
        <div>
            <h1>React List Rendering</h1>

            <h2>Student Details</h2>

            <ul>
                {students.map((student) => (
                    <li key={student.id}>
                        Name: {student.name} - Branch: {student.branch}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default App;