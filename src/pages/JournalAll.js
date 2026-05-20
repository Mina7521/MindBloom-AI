import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import DOMPurify from "dompurify";
import Button from "../components/Button";

function JournalAll() {
  const [entries, setEntries] = useState([]);
  const navigate = useNavigate();

  // LOAD ENTRIES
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

  useEffect(() => {
    loadEntries();
  }, []);

  // DELETE ENTRY
  const deleteEntry = (id) => {
  const activeUser = JSON.parse(
    localStorage.getItem("activeUser")
  );

  if (!activeUser) return;

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this journal?"
  );

  if (!confirmDelete) return;

  const updatedEntries = entries.filter(
    (e) => e.id !== id
  );

  setEntries(updatedEntries);

  const allEntries =
    JSON.parse(localStorage.getItem("entries")) || {};

  allEntries[activeUser.email] = updatedEntries;

  localStorage.setItem(
    "entries",
    JSON.stringify(allEntries)
  );

  alert("Journal deleted successfully ✅");
};

  // EDIT ENTRY
  const editEntry = (entry) => {
    localStorage.setItem(
      "editEntry",
      JSON.stringify(entry)
    );

    navigate("/dashboard", {
      state: {
        mode: "edit",
        entry
      }
    });
  };

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <h1>All Journal Entries</h1>

        <div className="journal-list">
          {entries.length === 0 ? (
            <div className="card">
              <h3>No entries yet ✨</h3>
              <p>
                Start writing your first journal.
              </p>
            </div>
          ) : (
            [...entries]
              .sort((a, b) => b.timestamp - a.timestamp)
              .map((entry) => (
                <div
                  key={entry.id}
                  className="card journal-long-card"
                  style={{
                    background:
                      entry.bgColor || "#fff"
                  }}
                >
                  <div className="journal-meta">
                    <span>{entry.date}</span>
                    <span>{entry.time}</span>
                  </div>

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

                  <div className="journal-actions">
                    <Button
                        variant="secondary"
                        className="btn-sm"
                        onClick={() => editEntry(entry)}
                    > Edit
                    </Button>
                    <Button
                       variant="danger"
                       className="btn-sm"
                       onClick={() => deleteEntry(entry.id)}
                     > Delete
                    </Button>
                  </div>
                </div>
              ))
          )}
        </div>
      </div>
    </>
  );
}

export default JournalAll;