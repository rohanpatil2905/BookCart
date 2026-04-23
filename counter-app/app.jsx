const { useState } = React;

function App() {
    const [count, setCount] = useState(0);

    const increment = () => setCount(prev => prev + 1);
    const decrement = () => setCount(prev => prev - 1);
    const reset = () => setCount(0);

    return (
        <div className="counter-container">
            <div className="count-display">
                {count}
            </div>
            <div className="controls">
                <button onClick={decrement}>Prev</button>
                <button onClick={reset}>Reset</button>
                <button onClick={increment}>Next</button>
            </div>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
