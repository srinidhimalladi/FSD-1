import React, { useState } from "react";

function App() {
    const [count, setCount] = useState(0);
    const [name, setName] = useState("");

    function increaseCount() {
        setCount(count + 1);
    }

    function decreaseCount() {
        setCount(count - 1);
    }

    function handleNameChange(event) {
        setName(event.target.value);
    }

    return (
        <div>
            <h1>React States and Events</h1>

            <h2>Counter Example</h2>

            <h3>Count: {count}</h3>

            <button onClick={increaseCount}>Increase</button>
            <button onClick={decreaseCount}>Decrease</button>

            <h2>Input Event Example</h2>

            <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={handleNameChange}
            />

            <h3>Hello, {name}!</h3>
        </div>
    );
}

export default App;