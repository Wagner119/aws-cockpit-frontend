import { useState } from "react";

export function Counter() {
    const [count, setCount] = useState(0);

    const increment = () => setCount(count + 1);
    const decrement = () => setCount(count - 1);
    const reset = () => setCount(0);

    return (
        <div style={{ textAlign: 'center', padding: '20px' }}>
            <h2>Counter</h2>
            <p>Der aktuelle Zählerstand ist: {count}</p>
            <div style={{ marginTop: '20px' }}>
                <button onClick={decrement} style={{ margin: '0 5px', padding: '10px 20px' }}>
                    -
                </button>
                <button onClick={reset} style={{ margin: '0 5px', padding: '10px 20px' }}>
                    Reset
                </button>
                <button onClick={increment} style={{ margin: '0 5px', padding: '10px 20px' }}>
                    +
                </button>
            </div>
        </div>
    );
}                        