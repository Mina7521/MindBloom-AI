import React from "react";
import Navbar from "../components/Navbar";
import Button from "../components/Button";
import "../styles/Insights.css";
import { motion } from "framer-motion";

import {
  CircularProgressbar,
  buildStyles
} from "react-circular-progressbar";

import "react-circular-progressbar/dist/styles.css";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer
} from "recharts";

function Insights() {

  const activeUser = JSON.parse(
    localStorage.getItem("activeUser")
  );

  const allEntries =
    JSON.parse(localStorage.getItem("entries")) || {};

  const entries =
    allEntries[activeUser?.email] || [];

  // =====================================
  // AI STATE
  // =====================================

  const [aiInsight, setAiInsight] =
    React.useState("");

  const [loadingAI, setLoadingAI] =
    React.useState(false);

  // =====================================
  // GEMINI AI
  // =====================================

  const getAIInsight = async () => {

    try {

      setLoadingAI(true);

      const res = await fetch(
        "http://localhost:5000/chat",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json"
          },

          body: JSON.stringify({
            message: `
Analyze this journal data and give emotional insights:
- dominant mood
- emotional trend
- weekly mental state
- short supportive advice

Data:
${JSON.stringify(entries)}
            `
          })
        }
      );

      const data = await res.json();

      setAiInsight(data.reply);

    } catch (err) {

      console.error("AI Error:", err);

    } finally {

      setLoadingAI(false);
    }
  };

  // =====================================
  // MOOD ANALYTICS
  // =====================================

  const moodCount = {};

  entries.forEach((e) => {

    moodCount[e.selectedMood] =
      (moodCount[e.selectedMood] || 0) + 1;
  });

  const pieData = Object.keys(moodCount).map(
    (mood) => ({
      name: mood,
      value: moodCount[mood]
    })
  );

  const COLORS = [
    "#06b6d4",
    "#3b82f6",
    "#14b8a6",
    "#f97316",
    "#ec4899"
  ];

  // =====================================
  // MOOD SCORE MAP
  // =====================================

  const moodScores = {
    Happy: 5,
    Calm: 4,
    Neutral: 3,
    Sad: 2,
    Angry: 1
  };

  // =====================================
  // WEEK DAYS
  // =====================================

  const weekDays = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ];

  // =====================================
  // WEEKLY ANALYTICS
  // =====================================

  const weeklyData = {};

  entries.forEach((entry) => {

    const day =
      weekDays[
        new Date(entry.date).getDay()
      ];

    const score =
      moodScores[entry.selectedMood] || 3;

    if (!weeklyData[day]) {
      weeklyData[day] = [];
    }

    weeklyData[day].push(score);
  });

  // =====================================
  // AVERAGES
  // =====================================

  const averages =
    Object.keys(weeklyData).map((day) => {

      const avg =
        weeklyData[day].reduce(
          (a, b) => a + b,
          0
        ) / weeklyData[day].length;

      return {
        day,
        avg
      };
    });

  // =====================================
  // BEST + WORST DAYS
  // =====================================

  const bestDay =
    [...averages].sort(
      (a, b) => b.avg - a.avg
    )[0]?.day || "None";

  const worstDay =
    [...averages].sort(
      (a, b) => a.avg - b.avg
    )[0]?.day || "None";

  // =====================================
  // EMOTIONAL SCORE
  // =====================================

  const totalMoodScore =
    entries.reduce(
      (sum, e) =>
        sum +
        (moodScores[e.selectedMood] || 3),
      0
    );

  const emotionalScore =
    entries.length
      ? Math.round(
          (
            totalMoodScore /
            (entries.length * 5)
          ) * 100
        )
      : 0;

  // =====================================
  // AVERAGE MOOD LABEL
  // =====================================

  const avgMoodValue =
    totalMoodScore / entries.length;

  let averageMood = "Neutral";

  if (avgMoodValue >= 4.5)
    averageMood = "Happy";

  else if (avgMoodValue >= 3.5)
    averageMood = "Calm";

  else if (avgMoodValue >= 2.5)
    averageMood = "Neutral";

  else if (avgMoodValue >= 1.5)
    averageMood = "Sad";

  else averageMood = "Angry";

 return (
  <>
    <Navbar />

    <div className="dashboard">

      {/* HERO (UNCHANGED) */}
      <div className="insight-hero">

        <motion.div
          className="hero-left"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >

          <p className="small-tag">
            Emotional Analytics
          </p>

          <h1>
            Understand your
            <span> emotional rhythm.</span>
          </h1>

          <p className="hero-desc">
            Track emotional patterns,
            discover your mental balance,
            and unlock AI-powered wellness insights beautifully.
          </p>

          {/* ONLY ONE BUTTON (KEEP HERE) */}
          <Button
            variant="secondary"
            onClick={getAIInsight}
          >
            Generate AI Insight
          </Button>

        </motion.div>

        <motion.div
          className="hero-right"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >

          <img
            src="https://cdn-icons-png.flaticon.com/512/4140/4140047.png"
            alt=""
          />

        </motion.div>

      </div>

      {/* ✅ AI BOX MOVED HERE (JUST BELOW HERO) */}
      {(loadingAI || aiInsight) && (
        <motion.div
          className="ai-result-box"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >

          <h2>🧠 Your Emotional AI Insight</h2>

          {loadingAI ? (
            <p>Analyzing your emotional patterns...</p>
          ) : (
            <p>{aiInsight}</p>
          )}

        </motion.div>
      )}

      {/* MAIN ANALYTICS (UNCHANGED) */}
      <div className="insight-layout">

        <motion.div
          className="score-section"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
        >

          <h2>Emotional Score</h2>

          <div className="score-circle">
            <CircularProgressbar
              value={emotionalScore}
              text={`${emotionalScore}%`}
              styles={buildStyles({
                pathColor: "#06b6d4",
                textColor: "#111827",
                trailColor: "#dbeafe"
              })}
            />
          </div>

          <p>
            Your emotional balance has remained stable this week with positive growth patterns.
          </p>

        </motion.div>

        <div className="side-insights">

          <motion.div className="mini-insight" whileHover={{ y: -5 }}>
            <h3>Best Day</h3>
            <p>{bestDay}</p>
          </motion.div>

          <motion.div className="mini-insight" whileHover={{ y: -5 }}>
            <h3>Hardest Day</h3>
            <p>{worstDay}</p>
          </motion.div>

          <motion.div className="mini-insight" whileHover={{ y: -5 }}>
            <h3>Average Mood</h3>
            <p>{averageMood}</p>
          </motion.div>

        </div>

      </div>

      {/* CHARTS (UNCHANGED) */}
      <div className="chart-section">

        <div className="chart-box">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={pieData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value">
                {pieData.map((_, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-box">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                outerRadius={110}
                label
              >
                {pieData.map((_, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>

    </div>
  </>
);
}

export default Insights;