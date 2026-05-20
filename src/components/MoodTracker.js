import React from "react";

function MoodTracker({ setMood }) {
  return (
    <div className="card">
      <h3>Select Your Mood</h3>

      <div className="moods">
        <button onClick={() => setMood("Happy")}>😊 Happy</button>
        <button onClick={() => setMood("Sad")}>😢 Sad</button>
        <button onClick={() => setMood("Angry")}>😡 Angry</button>
        <button onClick={() => setMood("Stressed")}>😰 Stressed</button>
        <button onClick={() => setMood("Neutral")}>😐 Neutral</button>
      </div>
    </div>
  );
}

export default MoodTracker;