
import React, { useEffect, useState } from "react";

function App() {
    const [students, setStudents] = useState([]);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [course, setCourse] = useState("");
    const [editId, setEditId] = useState(null);

    const API = "/api/students";

    // READ
    async function fetchStudents() {
        try {
            const response = await fetch(API);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to fetch students");
            }

            setStudents(data);
        } catch (error) {
            alert(error.message);
        }
    }

    useEffect(() => {
        fetchStudents();
    }, []);

    // CREATE and UPDATE
    async function handleSubmit(event) {
        event.preventDefault();

        const studentData = { name, email, course };

        try {
            const response = await fetch(
                editId ? `${API}/${editId}` : API,
                {
                    method: editId ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(studentData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Operation failed");
            }

            alert(editId ? "Student Updated!" : "Student Added!");

            setName("");
            setEmail("");
            setCourse("");
            setEditId(null);

            fetchStudents();
        } catch (error) {
            alert(error.message);
        }
    }

    // EDIT
    function handleEdit(student) {
        setName(student.name);
        setEmail(student.email);
        setCourse(student.course);
        setEditId(student._id);
    }

    // DELETE
    async function handleDelete(id) {
        if (!window.confirm("Are you sure you want to delete this student?")) {
            return;
        }

        try {
            const response = await fetch(`${API}/${id}`, {
                method: "DELETE"
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Delete failed");
            }

            alert("Student Deleted!");
            fetchStudents();
        } catch (error) {
            alert(error.message);
        }
    }

    function cancelEdit() {
        setName("");
        setEmail("");
        setCourse("");
        setEditId(null);
    }

    return (
        <div className="container">
            <h1>MERN Student Management System</h1>

            <h2>{editId ? "Update Student" : "Add Student"}</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter Student Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Enter Course"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    required
                />

                <button type="submit">
                    {editId ? "Update Student" : "Add Student"}
                </button>

                {editId && (
                    <button type="button" onClick={cancelEdit}>
                        Cancel
                    </button>
                )}
            </form>

            <h2>Student List</h2>

            {students.length === 0 ? (
                <p>No students found.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Course</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {students.map((student) => (
                            <tr key={student._id}>
                                <td>{student.name}</td>
                                <td>{student.email}</td>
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
                                        onClick={() => handleDelete(student._id)}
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
