import { useState, useEffect } from "react";

function VerySimpleTimer() {
  const [time, setTime] = useState(0);     
  const [speed, setSpeed] = useState(1000); 

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(time + 1);
    }, speed);

    return () => clearInterval(timer);
  });

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{time}</h1>

      
      <input
        type="number"
        value={speed}
        onChange={(e) => setSpeed(Number(e.target.value))}
      />
    </div>
  );
}

function App() {
  return (
    <>
      <VerySimpleTimer />
    </>
  );
}

export default App;
