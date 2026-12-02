
import React, { useState } from "react";

function App() {
    const [students, setStudents] = useState([]);
    const [name, setName] = useState("");
    const [course, setCourse] = useState("");
    const [editId, setEditId] = useState(null);

    // CREATE and UPDATE
    function handleSubmit(event) {
        event.preventDefault();

        if (!name.trim() || !course.trim()) {
            alert("Please fill all fields");
            return;
        }

        if (editId !== null) {
            setStudents(students.map((student) =>
                student.id === editId
                    ? { ...student, name, course }
                    : student
            ));
            setEditId(null);
        } else {
            const newStudent = {
                id: Date.now(),
                name,
                course
            };

            setStudents([...students, newStudent]);
        }

        setName("");
        setCourse("");
    }

    // EDIT
    function handleEdit(student) {
        setName(student.name);
        setCourse(student.course);
        setEditId(student.id);
    }

    // DELETE
    function handleDelete(id) {
        setStudents(students.filter((student) =>
            student.id !== id
        ));
    }

    return (
        <div className="container">
            <h1>Student Management System</h1>

            <h2>{editId !== null ? "Update Student" : "Add Student"}</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter Student Name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                />

                <input
                    type="text"
                    placeholder="Enter Course"
                    value={course}
                    onChange={(event) => setCourse(event.target.value)}
                />

                <button type="submit">
                    {editId !== null ? "Update Student" : "Add Student"}
                </button>
            </form>

            <h2>Student List</h2>

            {students.length === 0 ? (
                <p>No students added yet.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Course</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {students.map((student) => (
                            <tr key={student.id}>
                                <td>{student.id}</td>
                                <td>{student.name}</td>
                                <td>{student.course}</td>
                                <td>
                                    <button
                                        type="button"
                                        onClick={() => handleEdit(student)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => handleDelete(student.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default App;
