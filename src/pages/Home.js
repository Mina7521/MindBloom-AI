import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";


function Home() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [streak, setStreak] = useState(0);

  const quotes = [
    "Your mental health is a priority. 🌸",
    "Healing is not linear 💜",
    "Small progress is still progress 🌿",
    "Take a deep breath ✨",
    "Your feelings are valid ❤️",
    "Rest is productive too 🌙"
  ];

  const [currentQuote, setCurrentQuote] = useState(0);

  // ❌ removed Exercises feature
  const features = [
    {
      name: "Mood Predictor Quiz",
      desc: "Understand your emotional patterns through AI-based mood analysis.",
      img: "https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
    },
    {
      name: "Journal Writing",
      desc: "Write your thoughts freely and track emotional growth over time.",
      img: "https://cdn-icons-png.flaticon.com/512/3145/3145765.png"
    },
    {
      name: "Emotional Analytics",
     
      desc: "Visualize your mood trends and discover emotional insights.",
      img: "https://cdn-icons-png.flaticon.com/512/4341/4341139.png"
    },
    {
      name: "AI Chat Support",
      
      desc: "Talk to your AI companion whenever you feel overwhelmed.",
      img: "https://cdn-icons-png.flaticon.com/512/4712/4712027.png"
    },
    {
      name: "Daily Quotes",
      
      desc: "Get daily motivation to stay mentally strong and positive.",
      img: "https://cdn-icons-png.flaticon.com/512/3208/3208756.png"
    }
  ];

  useEffect(() => {
    const activeUser = JSON.parse(localStorage.getItem("activeUser"));
    if (activeUser) setName(activeUser.name);

    const loadStreak = () => {
      const saved = localStorage.getItem("streak");
      setStreak(saved ? Number(saved) : 0);
    };

    loadStreak();

    const interval = setInterval(loadStreak, 1000);

    const quoteInterval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 3000);

    return () => {
      clearInterval(interval);
      clearInterval(quoteInterval);
    };
  }, [quotes.length]);

  return (
    <>
      <Navbar />
      
      {/* HERO (UNCHANGED DESIGN) */}
      <div className="hero">
        <div className="hero-left">
          {name && <h3 className="welcome-text">Hi, {name} 👋</h3>}

          <h1>Your AI Companion for Better Mental Wellness</h1>

          <p>
            Track your emotions, write journals, discover positivity and grow
            mentally stronger every day.
          </p>

          <div className="card" style={{ margin: "15px 0" }}>
            <h3>🔥 Your Streak</h3>
            <p style={{ fontSize: "18px", fontWeight: "600" }}>
              {streak} day(s) in a row
            </p>
          </div>

          <Button variant="primary" onClick={() => navigate("/signup")}>
            Get Started
          </Button>
        </div>

        <div className="hero-right">
          <img
            src="https://img.pikbest.com/origin/10/42/14/36dpIkbEsTnH8.png!sw800"
            alt="mental wellness"
          />
        </div>
      </div>

      {/* QUOTE */}
      <section className="quote-day-section">
        <div className="quote-day-card animated-quote">
          <h2>🌸 Daily Motivation</h2>
          <p key={currentQuote} className="fade-quote">
            {quotes[currentQuote]}
          </p>
        </div>
      </section>

      {/* FEATURES (FIXED LAYOUT) */}
      <section className="features">
        <h2 className="feature-title">Features</h2>

        <div className="feature-list">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-row"
              onClick={() => navigate(feature.path)}
            >
              {/* LEFT IMAGE */}
              <div className="feature-img">
                <img src={feature.img} alt={feature.name} />
              </div>

              {/* RIGHT TEXT */}
              <div className="feature-text">
                <h3>{feature.name}</h3>
                <p>{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;