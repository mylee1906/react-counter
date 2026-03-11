import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  // tang
  const increase = () => {
    setCount(count + 1);
  };
  // giam
  const decrease = () => {
    setCount(count - 1);
  };
  // reset
  const reset = () => {
    setCount(0);
  };
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        flexDirection: "column",
        textAlign: "center",
      }}
    >
      <h1>React Counter</h1>
      <h2>{count}</h2>
      <button onClick={increase}>Increase</button>
      <button onClick={decrease}>Decrease</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default App;
