import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();

  // ✅ AUTO REDIRECT (NO UI CHANGE)
  useEffect(() => {
    const loggedIn = localStorage.getItem("loggedIn");

    if (loggedIn) {
      navigate("/home");
    }
  }, [navigate]);

  return (
    <>
      {/* HERO SECTION */}
      <div className="hero">

        <div className="blob blob1"></div>
        <div className="blob blob2"></div>

        <div className="hero-left">

          <h1>Your AI Companion for Better Mental Wellness</h1>

          <p>
            Track your emotions, write journals, discover positivity
            and grow mentally stronger every day.
          </p>

          <div style={{ display: "flex", gap: "12px" }}>
            <button onClick={() => navigate("/login")}>
              Login
            </button>

            <button onClick={() => navigate("/signup")}>
              Get Started
            </button>
          </div>

        </div>

        <div className="hero-right">
          <img
            src="girl.png"
            alt="MindBloom"
          />
        </div>

      </div>

     
    </>
  );
}

export default LandingPage;