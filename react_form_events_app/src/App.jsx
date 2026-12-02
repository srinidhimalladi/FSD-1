import React, { useState } from "react";

function App() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        course: ""
    });

    const [submitted, setSubmitted] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });

        setSubmitted(false);
    }

    function handleSubmit(event) {
        event.preventDefault();
        setSubmitted(true);
    }

    return (
        <div>
            <h1>Student Registration Form</h1>

            <form onSubmit={handleSubmit}>
                <label>Name:</label>
                <br />
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <label>Email:</label>
                <br />
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <label>Course:</label>
                <br />
                <select
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Course</option>
                    <option value="B.Tech">B.Tech</option>
                    <option value="BCA">BCA</option>
                    <option value="MCA">MCA</option>
                </select>

                <br /><br />

                <button type="submit">Register</button>
            </form>

            {submitted && (
                <div>
                    <h2>Registration Successful!</h2>
                    <p>Name: {formData.name}</p>
                    <p>Email: {formData.email}</p>
                    <p>Course: {formData.course}</p>
                </div>
            )}
        </div>
    );
}

export default App;