import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import "../styles/Profile.css";

function Profile() {

  // USER
  const user = JSON.parse(
    localStorage.getItem("activeUser") || "{}"
  );

  // STATES
  const [name, setName] = useState(
    user.name || ""
  );

  const [email, setEmail] = useState(
    user.email || ""
  );

  const [streak, setStreak] = useState(0);

  const [journalCount, setJournalCount] = useState(0);

  // LOAD REAL JOURNAL DATA
  useEffect(() => {

  const activeUser = JSON.parse(
    localStorage.getItem("activeUser")
  );

  if (!activeUser) return;

  // GET ALL ENTRIES
  const allEntries =
    JSON.parse(
      localStorage.getItem("entries")
    ) || {};

  // USER ENTRIES
  const userEntries =
    allEntries[activeUser.email] || [];

  // JOURNAL COUNT
  setJournalCount(userEntries.length);

  // NO ENTRIES
  if (!userEntries.length) {
    setStreak(0);
    return;
  }

  // UNIQUE DATES
  const uniqueDates = [
    ...new Set(
      userEntries.map((entry) => entry.date)
    )
  ];

  // SORT DATES
  const sortedDates = uniqueDates
    .map((date) => new Date(date))
    .sort((a, b) => b - a);

  let currentStreak = 1;

  for (
    let i = 0;
    i < sortedDates.length - 1;
    i++
  ) {

    const current = sortedDates[i];

    const next = sortedDates[i + 1];

    const diff =
      (current - next) /
      (1000 * 60 * 60 * 24);

    if (diff <= 1.5) {
      currentStreak++;
    } else {
      break;
    }
  }

  setStreak(currentStreak);

}, []); 
  // UPDATE PROFILE
  const updateProfile = () => {

    const updatedUser = {
      ...user,
      name,
      email
    };

    localStorage.setItem(
      "activeUser",
      JSON.stringify(updatedUser)
    );

    alert("Profile Updated 🌸");
  };

  // LOGOUT
  const logout = () => {

    localStorage.removeItem("loggedIn");

    window.location.href = "/";
  };

  return (
    <>
      <Navbar />

      <div className="profile-page">

        {/* BLOBS */}
        <div className="profile-blob profile-blob1"></div>
        <div className="profile-blob profile-blob2"></div>

        <div className="profile-container">

          <div className="profile-card">

            {/* AVATAR */}
            <div className="profile-avatar">
              {name
                ? name.charAt(0).toUpperCase()
                : "U"}
            </div>

            {/* NAME */}
            <h1 className="profile-title">
              {name || "User"}
            </h1>

            <p className="profile-subtitle">
              Your safe space for healing & growth 🌸
            </p>

            {/* STATS */}
            <div className="profile-stats">

              <div className="stat-box">
                <h2>🔥 {streak}</h2>
                <p>Day Streak</p>
              </div>

              <div className="stat-box">
                <h2> {journalCount}</h2>
                <p>Journals</p>
              </div>

            </div>

            {/* INPUT */}
            <div className="profile-input-group">

              <label>Name</label>

              <input
                type="text"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                placeholder="Enter your name"
              />

            </div>

            <div className="profile-input-group">

              <label>Email</label>

              <input
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                placeholder="Enter your email"
              />

            </div>

            {/* BUTTONS */}
            <div className="profile-buttons">

              <button
                className="save-profile-btn"
                onClick={updateProfile}
              >
                Save Changes
              </button>

              <button
                className="logout-profile-btn"
                onClick={logout}
              >
                Logout
              </button>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default Profile;