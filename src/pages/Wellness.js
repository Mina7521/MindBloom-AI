import React from "react";
import Navbar from "../components/Navbar";

function Wellness() {

  const exercises = [
    {
      name: "Mountain Pose",
      img: "https://png.pngtree.com/png-clipart/20200701/original/pngtree-cartoon-character-fitness-female-sports-gym-illustration-png-image_5426484.jpg",
      description:
        "Improves posture, balance and breathing awareness.",
      steps: [
        "Stand tall with feet together",
        "Relax shoulders",
        "Keep hands at sides",
        "Take slow deep breaths",
        "Hold for 30 seconds"
      ]
    },

    {
      name: "Lotus Pose",
      img: "https://cdn-icons-png.flaticon.com/512/2647/2647625.png",
      description:
        "Helps calm the mind and improve concentration.",
      steps: [
        "Sit on the floor comfortably",
        "Cross your legs gently",
        "Rest hands on knees",
        "Keep spine straight",
        "Breathe slowly for 1 minute"
      ]
    },

    {
      name: "Neck Stretch",
      img: "https://cdn-icons-png.flaticon.com/512/3048/3048122.png",
      description:
        "Reduces neck tension and improves flexibility.",
      steps: [
        "Sit or stand comfortably",
        "Tilt head slowly to one side",
        "Hold for 10 seconds",
        "Repeat on opposite side",
        "Relax shoulders while stretching"
      ]
    },

    {
      name: "Deep Breathing",
      img: "https://cdn-icons-png.flaticon.com/512/3774/3774299.png",
      description:
        "Relax your mind and body with controlled breathing.",
      steps: [
        "Sit comfortably",
        "Inhale deeply through nose",
        "Hold breath for 4 seconds",
        "Exhale slowly through mouth",
        "Repeat 5 times"
      ]
    },

    {
      name: "Child's Pose",
      img: "https://cdn-icons-png.flaticon.com/512/2906/2906496.png",
      description:
        "Relieves stress and gently stretches the back.",
      steps: [
        "Kneel on the floor",
        "Sit back on heels",
        "Stretch arms forward",
        "Lower chest gently",
        "Hold for 30 seconds"
      ]
    },

    {
      name: "Meditation",
      img: "https://cdn-icons-png.flaticon.com/512/4140/4140048.png",
      description:
        "Improves focus and emotional calmness.",
      steps: [
        "Sit quietly",
        "Close your eyes",
        "Focus on breathing",
        "Let thoughts pass naturally",
        "Meditate for 5 minutes"
      ]
    }
  ];

  return (
    <>
      <Navbar />

      <div className="dashboard">

        <h1>Exercises</h1>

        <div className="feature-grid">
          {exercises.map((item, index) => (
            <div
              key={index}
              className="card wellness-card"
            >

              <img
                src={item.img}
                alt={item.name}
                width="120"
              />

              <h3>{item.name}</h3>

              <p className="exercise-desc">
                {item.description}
              </p>

              <div className="exercise-steps">

                <h4>Steps:</h4>

                <ul>
                  {item.steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ul>

              </div>

            </div>
          ))}
        </div>

      </div>
    </>
  );
}

export default Wellness;