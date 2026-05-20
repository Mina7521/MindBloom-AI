import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import DOMPurify from "dompurify";

function Dashboard() {
  const navigate = useNavigate();

  const [text, setText] = useState("");
  const [entries, setEntries] = useState([]);
  const [selectedMood, setSelectedMood] = useState("");
  const [bgColor, setBgColor] = useState("#FFD6E0");
  const [editId, setEditId] = useState(null);

  const moods = [
    { emoji: "😊", label: "Happy" },
    { emoji: "😢", label: "Sad" },
    { emoji: "😡", label: "Angry" },
    { emoji: "😰", label: "Stressed" },
    { emoji: "😌", label: "Calm" },
    { emoji: "🤩", label: "Excited" },
    { emoji: "🥺", label: "Lonely" },
    { emoji: "😴", label: "Tired" },
    { emoji: "🙏", label: "Grateful" },
    { emoji: "💪", label: "Motivated" }
  ];

  const colors = [
    "#FFD6E0",
    "#D6F0FF",
    "#E5FFCC",
    "#FFF0C9",
    "#EBD4FF"
  ];

  useEffect(() => {
  const activeUser = JSON.parse(
    localStorage.getItem("activeUser")
  );

  if (!activeUser) return;

  const allEntries =
    JSON.parse(localStorage.getItem("entries")) || {};

  const userEntries =
    allEntries[activeUser.email] || [];

  setEntries(userEntries);

  // LOAD EDIT ENTRY
  const editEntryData = JSON.parse(
    localStorage.getItem("editEntry")
  );

  if (editEntryData) {
    setText(editEntryData.text);
    setSelectedMood(editEntryData.selectedMood);
    setBgColor(editEntryData.bgColor);
    setEditId(editEntryData.id);

    // remove after loading
    localStorage.removeItem("editEntry");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }
}, []);

  const resetForm = () => {
    setText("");
    setSelectedMood("");
    setBgColor("#FFD6E0");
    setEditId(null);
  };

  // -------------------------
  // STREAK UPDATE
  // -------------------------
  const updateUserStreak = () => {
    const activeUser = JSON.parse(
      localStorage.getItem("activeUser")
    );

    if (!activeUser) return;

    let allStreaks =
      JSON.parse(localStorage.getItem("userStreaks")) || {};

    const today = new Date().toDateString();

    let userStreakData =
      allStreaks[activeUser.email] || {
        streak: 0,
        lastJournalDate: null
      };

    // prevent multiple streak updates same day
    if (userStreakData.lastJournalDate === today) {
      return;
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    if (
      userStreakData.lastJournalDate ===
      yesterday.toDateString()
    ) {
      userStreakData.streak += 1;
    } else {
      userStreakData.streak = 1;
    }

    userStreakData.lastJournalDate = today;

    allStreaks[activeUser.email] = userStreakData;

    localStorage.setItem(
      "userStreaks",
      JSON.stringify(allStreaks)
    );

    window.dispatchEvent(new Event("streakUpdated"));
  };

  // -------------------------
  // SAVE JOURNAL
  // -------------------------
  const saveJournal = () => {
    if (!text.trim() || !selectedMood) {
      alert("Please write journal and select mood");
      return;
    }

    const activeUser = JSON.parse(
      localStorage.getItem("activeUser")
    );

    if (!activeUser) return;

    let allEntries =
      JSON.parse(localStorage.getItem("entries")) || {};

    let userEntries =
      allEntries[activeUser.email] || [];

    if (editId) {
      // update existing journal
      userEntries = userEntries.map((entry) =>
        entry.id === editId
          ? {
              ...entry,
              text,
              selectedMood,
              bgColor
            }
          : entry
      );
    } else {
      // create new journal
      const newEntry = {
        id: Date.now(),
        text,
        selectedMood,
        bgColor,
        date: new Date().toISOString(),
        time: new Date().toLocaleTimeString(),
        timestamp: Date.now()
      };

      userEntries.push(newEntry);

      // update streak only on new entry
      updateUserStreak();
    }

    allEntries[activeUser.email] = userEntries;

    localStorage.setItem(
      "entries",
      JSON.stringify(allEntries)
    );

    setEntries(userEntries);
    resetForm();

    alert(
      editId
        ? "Journal updated successfully"
        : "Journal saved successfully"
    );
  };

  const recentEntries = [...entries]
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, 3);

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <div className="card journal-section">
          <h2>
            {editId
              ? "Edit Journal Entry"
              : "Create Journal Entry"}
          </h2>

          {/* MOODS */}
          <div className="moods">
            {moods.map((m, i) => (
              <div
                key={i}
                className={
                  selectedMood === m.label
                    ? "mood-box activeMood"
                    : "mood-box"
                }
                onClick={() =>
                  setSelectedMood(m.label)
                }
              >
                <span>{m.emoji}</span>
                <p>{m.label}</p>
              </div>
            ))}
          </div>

          {/* COLORS */}
          <div className="color-picker">
            {colors.map((c, i) => (
              <div
                key={i}
                className="color-circle"
                onClick={() => setBgColor(c)}
                style={{
                  background: c,
                  border:
                    bgColor === c
                      ? "3px solid #333"
                      : "2px solid transparent",
                  transform:
                    bgColor === c
                      ? "scale(1.1)"
                      : "scale(1)",
                  transition: "0.2s ease",
                  cursor: "pointer"
                }}
              />
            ))}
          </div>

          {/* EDITOR */}
          <CKEditor
            editor={ClassicEditor}
            data={text}
            onChange={(e, editor) =>
              setText(editor.getData())
            }
          />

          <button onClick={saveJournal}>
            {editId
              ? "Update Journal"
              : "Save Journal"}
          </button>
        </div>

        {/* RECENT JOURNALS */}
        <div className="recent-section">
          <h2>Recent Journals</h2>

          <div className="feature-grid">
            {recentEntries.length === 0 ? (
              <div className="card">
                <h3>No journals yet ✨</h3>
                <p>
                  Start writing your first journal.
                </p>
              </div>
            ) : (
              recentEntries.map((entry) => (
                <div
                  key={entry.id}
                  className="card"
                  style={{
                    background: entry.bgColor
                  }}
                >
                  <p>
                    {entry.date} • {entry.time}
                  </p>

                  <h3>
                    Mood: {entry.selectedMood}
                  </h3>

                  <div
                    dangerouslySetInnerHTML={{
                      __html: DOMPurify.sanitize(
                        entry.text
                      )
                    }}
                  />
                </div>
              ))
            )}

            {/* VIEW ALL */}
            <div
              className="card view-all-card"
              onClick={() =>
                navigate("/journals")
              }
            >
              <h1>📚</h1>
              <h3>View All Journals</h3>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;