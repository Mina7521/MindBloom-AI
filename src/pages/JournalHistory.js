import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { journalAIFilter } from "../utils/journalAIFilter";

function JournalHistory() {
  const [entries, setEntries] = useState([]);
  const [search, setSearch] = useState("");
  const [filterMood, setFilterMood] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");

  const navigate = useNavigate();

  // -----------------------------
  // LOAD ENTRIES (FIXED SOURCE)
  // -----------------------------
  useEffect(() => {
    const loadEntries = () => {
      const activeUser = JSON.parse(
        localStorage.getItem("activeUser")
      );

      if (!activeUser) return;

      const allEntries =
        JSON.parse(localStorage.getItem("entries")) || {};

      const userEntries =
        allEntries[activeUser.email] || [];

      setEntries(userEntries);
    };

    loadEntries();

    // 🔥 sync when localStorage changes
    const sync = (e) => {
      if (e.key === "entries") {
        loadEntries();
      }
    };

    window.addEventListener("storage", sync);

    return () => {
      window.removeEventListener("storage", sync);
    };
  }, []);

  const moods = [
    "Happy",
    "Sad",
    "Angry",
    "Stressed",
    "Calm",
    "Excited",
    "Lonely",
    "Tired",
    "Grateful",
    "Motivated"
  ];

  // -----------------------------
  // RESTORE ENTRY (FIXED)
  // -----------------------------
  const restoreEntry = (entry) => {
    const activeUser = JSON.parse(
      localStorage.getItem("activeUser")
    );

    if (!activeUser) return;

    const allEntries =
      JSON.parse(localStorage.getItem("entries")) || {};

    const userEntries =
      allEntries[activeUser.email] || [];

    // remove from history
    const updatedEntries = userEntries.filter(
      (e) => e.id !== entry.id
    );

    allEntries[activeUser.email] = updatedEntries;

    localStorage.setItem(
      "entries",
      JSON.stringify(allEntries)
    );

    setEntries(updatedEntries);

    alert("Journal restored successfully ✅");
  };

  // -----------------------------
  // EDIT ENTRY
  // -----------------------------
  const editEntry = (entry) => {
    navigate("/dashboard", {
      state: {
        entry,
        mode: "edit"
      }
    });
  };

  // -----------------------------
  // FILTER + SORT
  // -----------------------------
  const filteredEntries = journalAIFilter(entries, search)
    .filter((entry) =>
      filterMood ? entry.selectedMood === filterMood : true
    )
    .sort((a, b) =>
      sortOrder === "newest"
        ? b.timestamp - a.timestamp
        : a.timestamp - b.timestamp
    );

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <h1>🗑 Journal History</h1>

        {/* Filters */}
        <div className="card history-filters">
          <input
            type="text"
            placeholder="Search journals..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filterMood}
            onChange={(e) => setFilterMood(e.target.value)}
          >
            <option value="">All Moods</option>
            {moods.map((m, i) => (
              <option key={i} value={m}>
                {m}
              </option>
            ))}
          </select>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </select>
        </div>

        {/* History Entries */}
        <div className="feature-grid">
          {filteredEntries.length > 0 ? (
            filteredEntries.map((entry) => (
              <div
                key={entry.id}
                className="card history-card"
                style={{
                  background: entry.bgColor || "#fff"
                }}
              >
                <p className="history-date">
                  {entry.date} • {entry.time}
                </p>

                <h3>Mood: {entry.selectedMood}</h3>

                <div
                  dangerouslySetInnerHTML={{
                    __html: entry.text || ""
                  }}
                />

                <div className="journal-actions">
                  <button onClick={() => restoreEntry(entry)}>
                    ♻ Restore
                  </button>

                  <button onClick={() => editEntry(entry)}>
                    ✏ Edit
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="card">
              <h3>No journal history found</h3>
              <p>Deleted journals will appear here</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default JournalHistory;