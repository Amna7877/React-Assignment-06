import { useState } from "react";
function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div className="counter-card">
            <h2>Counter App</h2>

            <div className="count">{count}</div>

            <div className="btn-group">
            <button onClick={() => setCount(count + 1)}>
             + Increment
            </button>

            <button onClick={() => setCount(count - 1)}>
            - Decrement
            </button>
            </div>
        </div>
    );
}

export default Counter;