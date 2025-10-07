// Timer.js
import { useState, useEffect } from "react";

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setSeconds((prev) => prev + 1), 1000);
    return () => clearInterval(timer); // cleanup when unmounted
  }, []);

  return (
    <div style={styles}>
      <h2>Timer Example (useEffect)</h2>
      <p>Time passed: {seconds}s</p>
    </div>
  );
}

const styles = { border: "1px solid gray", padding: 10, margin: 10 };

export default Timer;
