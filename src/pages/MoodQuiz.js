import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Button from "../components/Button";

function MoodQuiz() {
  const questions = [
    {
      question: "How do you feel when you wake up?",
      options: [
        { text: "Energetic", mood: "Motivated" },
        { text: "Calm", mood: "Calm" },
        { text: "Tired", mood: "Sad" },
        { text: "Anxious", mood: "Anxious" }
      ]
    },
    {
      question: "How often do you feel overwhelmed?",
      options: [
        { text: "Very often", mood: "Stressed" },
        { text: "Sometimes", mood: "Anxious" },
        { text: "Rarely", mood: "Calm" },
        { text: "Never", mood: "Happy" }
      ]
    },
    {
      question: "How social do you feel lately?",
      options: [
        { text: "Very social", mood: "Happy" },
        { text: "Avoiding people", mood: "Lonely" },
        { text: "I prefer silence", mood: "Calm" },
        { text: "I feel irritated", mood: "Angry" }
      ]
    },
    {
      question: "How do you react to stress?",
      options: [
        { text: "Stay calm", mood: "Calm" },
        { text: "Get frustrated", mood: "Angry" },
        { text: "Overthink", mood: "Anxious" },
        { text: "Lose motivation", mood: "Sad" }
      ]
    },
    {
      question: "How productive are you lately?",
      options: [
        { text: "Very productive", mood: "Motivated" },
        { text: "Balanced", mood: "Happy" },
        { text: "Not productive", mood: "Sad" },
        { text: "Burnt out", mood: "Stressed" }
      ]
    },
    {
      question: "How well are you sleeping?",
      options: [
        { text: "Very well", mood: "Calm" },
        { text: "Poorly", mood: "Anxious" },
        { text: "Too much", mood: "Sad" },
        { text: "Interrupted sleep", mood: "Stressed" }
      ]
    },
    {
      question: "How do you feel emotionally today?",
      options: [
        { text: "Happy", mood: "Happy" },
        { text: "Lonely", mood: "Lonely" },
        { text: "Irritated", mood: "Angry" },
        { text: "Worried", mood: "Anxious" }
      ]
    },
    {
      question: "What best describes your thoughts lately?",
      options: [
        { text: "Positive", mood: "Happy" },
        { text: "Focused", mood: "Motivated" },
        { text: "Negative", mood: "Sad" },
        { text: "Overthinking", mood: "Anxious" }
      ]
    }
  ];

  const moodData = {
    Happy: {
      emoji: "😊",
      tip: "Keep spreading positivity and maintain balance.",
      quote: "Happiness grows when shared."
    },
    Sad: {
      emoji: "😢",
      tip: "Take small steps and talk to someone you trust.",
      quote: "Healing takes time and that's okay."
    },
    Stressed: {
      emoji: "😰",
      tip: "Take breaks and focus on one task at a time.",
      quote: "You do not have to do everything today."
    },
    Angry: {
      emoji: "😡",
      tip: "Pause, breathe deeply and give yourself space.",
      quote: "Calm minds create better decisions."
    },
    Lonely: {
      emoji: "🥺",
      tip: "Reach out to someone you care about.",
      quote: "You are never truly alone."
    },
    Calm: {
      emoji: "😌",
      tip: "Maintain your peaceful habits.",
      quote: "Peace begins within."
    },
    Motivated: {
      emoji: "💪",
      tip: "Keep building momentum one step at a time.",
      quote: "Small progress is still progress."
    },
    Anxious: {
      emoji: "😟",
      tip: "Ground yourself and slow your breathing.",
      quote: "You are safe in this moment."
    }
  };

  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState("");

  const handleAnswer = (index, mood) => {
    const updated = [...answers];
    updated[index] = mood;
    setAnswers(updated);
  };

  const calculateMood = () => {
    const scores = {};

    answers.forEach((mood) => {
      scores[mood] = (scores[mood] || 0) + 1;
    });

    let highestMood = "";
    let highestScore = 0;

    Object.keys(scores).forEach((mood) => {
      if (scores[mood] > highestScore) {
        highestScore = scores[mood];
        highestMood = mood;
      }
    });

    setResult(highestMood);
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          padding: "20px"
        }}
      >
        {/* HEADER */}
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <h1>Mood Predictor Quiz</h1>

          {/* PROGRESS */}
          <div
            style={{
              height: "6px",
              background: "#eee",
              borderRadius: "5px",
              marginTop: "10px"
            }}
          >
            <div
              style={{
                width: `${(answers.filter(Boolean).length / questions.length) * 100}%`,
                height: "100%",
                background: "#999",
                borderRadius: "5px"
              }}
            />
          </div>
        </div>
        <div className="moodquiz-page">

  <div className="profile-blob profile-blob1"></div>
  <div className="profile-blob profile-blob2"></div>

  <div className="moodquiz-container">
     {/* your quiz */}
  </div>

</div>
        {/* QUIZ */}
        {!result ? (
          <>
            {questions.map((q, index) => (
              <div
                key={index}
                style={{
                  padding: "15px",
                  border: "1px solid #ddd",
                  borderRadius: "10px",
                  marginBottom: "15px"
                }}
              >
                <h3 style={{ marginBottom: "10px" }}>
                  {index + 1}. {q.question}
                </h3>

                {/* OPTIONS (RADIO STYLE - NO BUTTONS) */}
                <div>
                  {q.options.map((option, i) => (
                    <label
                      key={i}
                      style={{
                        display: "block",
                        marginBottom: "8px",
                        cursor: "pointer"
                      }}
                    >
                      <input
                        type="radio"
                        name={`question-${index}`}
                        checked={answers[index] === option.mood}
                        onChange={() =>
                          handleAnswer(index, option.mood)
                        }
                        style={{ marginRight: "8px" }}
                      />
                      {option.text}
                    </label>
                  ))}
                </div>
              </div>
            ))}

            {/* SUBMIT */}
            <div style={{ textAlign: "center" }}>
              <Button
  variant="primary"
  onClick={calculateMood}
>
  Predict Mood
</Button>
            </div>
          </>
        ) : (
          /* RESULT */
          <div
            style={{
              textAlign: "center",
              padding: "20px",
              border: "1px solid #ddd",
              borderRadius: "10px"
            }}
          >
            <h1>{moodData[result].emoji}</h1>
            <h2>Your Current Mood is: {result}</h2>
            <p>{moodData[result].tip}</p>
            <h3>"{moodData[result].quote}"</h3>

            <Button
  variant="danger"
  onClick={() => {
    setResult("");
    setAnswers([]);
  }}
>
  Restart Quiz
</Button>
          </div>
        )}
      </div>
    </>
  );
}

export default MoodQuiz;