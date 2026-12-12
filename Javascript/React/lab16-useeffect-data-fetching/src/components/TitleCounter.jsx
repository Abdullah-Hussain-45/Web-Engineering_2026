import { useState, useEffect } from "react";

export default function TitleCounter() {
  const [n, setN] = useState(0);

  // Runs after mount and whenever `n` changes
  // Step 3 test: remove `[n]` to see it log on every render, then put `[n]` back
  useEffect(() => {
    document.title = `Count: ${n}`;
    console.log("Effect ran, n is:", n);
  }, [n]);

  return (
    <div>
      <h3>Count: {n}</h3>
      <button type="button" onClick={() => setN(n + 1)}>
        Add 1
      </button>
    </div>
  );
}