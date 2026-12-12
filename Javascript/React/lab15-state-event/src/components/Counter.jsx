import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  function handleIncrement() {
    console.log("Before setCount:", count); // Snapshot of current render
    setCount(count + 1);
    console.log("After setCount:", count);  // Still the old value in this render
  }

  function handleTriple() {
    // Using updater form (c => c + 1) queues three sequential updates
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
  }

  return (
    <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
      <h2>Count: {count}</h2>
      <button type="button" onClick={handleIncrement}>+1</button>
      <button type="button" onClick={() => setCount(count - 1)}>-1</button>
      <button type="button" onClick={handleTriple}>+3 (Updater)</button>
      <button type="button" onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}