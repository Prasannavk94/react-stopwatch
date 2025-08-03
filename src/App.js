import "./styles.css";
import { useEffect, useState } from "react";

export default function App() {
  const initialTime = "00:00:000";
  const [time, setTime] = useState(initialTime);
  const [timer, setTimer] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const getTime = (t, padLength = 2) => {
    return t >= 1
      ? t.toString().padStart(padLength, "0")
      : "0".padStart(padLength, "0");
  };
  const handleReset = () => {
    setIsRunning(false);
    setTime(initialTime);
    setTimer(0);
    setLaps([]);
  };
  const formatTimer = (t) => {
    const ms = t % 1000;
    const seconds = Math.floor((t % (1000 * 60)) / 1000);
    const minutes = Math.floor(t / (1000 * 60));
    return getTime(minutes) + ":" + getTime(seconds) + ":" + getTime(ms, 3);
  };
  useEffect(() => {
    let intervalId = 0;
    const startTime = Date.now() - timer;
    if (isRunning) {
      intervalId = setInterval(() => {
        setTimer(() => {
          const newTimer = Date.now() - startTime;
          setTime(formatTimer(newTimer));
          return newTimer;
        });
      }, 10);
    }
    return () => clearInterval(intervalId);
  }, [isRunning]);
  return (
    <div className="App">
      <h1>⏱️ Stopwatch</h1>
      <div className="watch">
        <span className="time">{time}</span>
      </div>
      <div className="actions">
        <button
          name="start"
          onClick={() => setIsRunning(true)}
          disabled={isRunning}
        >
          {time === initialTime ? "Start" : "Resume"}
        </button>
        <button name="stop" onClick={() => setIsRunning(false)}>
          Stop
        </button>
        <button name="reset" onClick={handleReset}>
          Reset
        </button>
        <button
          name="laptime"
          onClick={() => setLaps((l) => [...l, time])}
          disabled={!isRunning}
        >
          Lap time
        </button>
      </div>
      {laps.length > 0 && <h3>Lap time</h3>}
      {laps.map((lap, i) => (
        <p className="laps" key={`lap${i}`}>
          Lap {i + 1} {lap}
        </p>
      ))}
    </div>
  );
}
