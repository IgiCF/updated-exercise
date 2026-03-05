import React, { useState } from "react"
import RepetitionEx from "./components/repex";
import DurationEx from "./components/durax";
import RunningExercise from "./components/runex/RunningExercise";
import "./App.css";

function App() {
  const [selectedExercise, setSelectedExercise] = useState(null);

  const exercises = [
    { name: "Push-Ups", type: "repetition"},
    { name: "Plank", type: "duration"},
    { name: "Bicep Curl", type: "repetition"},
    { name: "Bench Press", type: "repetition"},
    { name: "Running", type: "running"}
  ];

  let screen = <h2>Select an Exercise</h2>

  if (selectedExercise) {
    if (selectedExercise.type === "repetition") {
      screen = (
        <RepetitionEx name={selectedExercise.name}
        goBack={() => setSelectedExercise(null)}/>
      );
    } else if (selectedExercise.type === "duration") {
      screen = (
        <DurationEx name={selectedExercise.name}
        goBack={() => setSelectedExercise(null)}/>
      );
    } else if (selectedExercise.type === "running") {
      screen = (
        <RunningExercise name={selectedExercise.name}
        goBack={() => setSelectedExercise(null)}/>
      );
    }
  }

  return (
    <div className="app-container">
  {!selectedExercise &&
    exercises.map((exercise, index) => (
      <button
        key={index}
        onClick={() => setSelectedExercise(exercise)}
        className="exercise-button"
      >
        {exercise.name}
      </button>
    ))}
  {screen}
</div>
  );
}
export default App;
