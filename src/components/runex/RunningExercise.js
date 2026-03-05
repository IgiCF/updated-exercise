import React, { useState, useEffect } from "react";
function RunningExercise({ name, goBack }) {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [laps, setLaps] = useState([]);

  useEffect(() => {
    let interval = null;

    if (isActive) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else if (!isActive && seconds !== 0) {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isActive]);

  const toggle = () => {
    setIsActive(!isActive);
  };

  const recordLap = () => {
    setLaps([...laps, seconds]);
  };

  const reset = () => {
    setSeconds(0);
    setIsActive(false);
    setLaps([]);
  };

  const formatTime = () => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div>
      <h2>Running Exercise</h2>
      <h1>{formatTime()}</h1>

      <button onClick={toggle}>
        {isActive ? "Pause" : "Start"}
      </button>

      <button onClick={recordLap} disabled={!isActive}>
        Lap
      </button>

      <button onClick={reset}>
        Reset
      </button>

      <h3>Laps:</h3>
      <ul>
        {laps.map((lap, index) => (
          <li key={index}>
            Lap {index + 1}: {Math.floor(lap / 60)}:
            {lap % 60 < 10 ? "0" : ""}
            {lap % 60}
          </li>
        ))}
      </ul>

      <button onClick={goBack}>
        Return
      </button>

    </div>
  );
}

export default RunningExercise;