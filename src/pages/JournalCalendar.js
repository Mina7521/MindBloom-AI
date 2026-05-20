import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Button from "../components/Button";

const COLORS = [
  "#ff6b6b",
  "#ffd93d",
  "#6bcB77",
  "#4d96ff",
  "#b197fc"
];

const BACKGROUNDS = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
  "https://images.unsplash.com/photo-1493246507139-91e8fad9978e",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
  "https://images.unsplash.com/photo-1511988617509-a57c8a288659",
  "https://images.unsplash.com/photo-1511300636408-a63a89df3482",
  "https://img.magnific.com/free-vector/beige-leafy-watercolor-background-vector_53876-136491.jpg?semt=ais_hybrid&w=740&q=80"
];

function JournalCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState({});
  const [selectedDate, setSelectedDate] = useState(null);
  const [text, setText] = useState("");
  const [color, setColor] = useState(COLORS[0]);

  const [bgImage, setBgImage] = useState("");
  const [bgColor, setBgColor] = useState("");
  const [showBackgrounds, setShowBackgrounds] = useState(false);

  // Load user-specific data
  useEffect(() => {
    const activeUser = JSON.parse(
      localStorage.getItem("activeUser")
    );

    if (!activeUser) return;

    const allEvents =
      JSON.parse(
        localStorage.getItem("calendarEvents")
      ) || {};

    const userEvents =
      allEvents[activeUser.email] || {};

    setEvents(userEvents);

    const allBackgrounds =
      JSON.parse(
        localStorage.getItem("calendarBackgrounds")
      ) || {};

    const allColors =
      JSON.parse(
        localStorage.getItem("calendarBgColors")
      ) || {};

    setBgImage(
      allBackgrounds[activeUser.email] || ""
    );

    setBgColor(
      allColors[activeUser.email] || ""
    );
  }, []);

  // Save user-specific events
  const saveEvents = (updated) => {
    const activeUser = JSON.parse(
      localStorage.getItem("activeUser")
    );

    if (!activeUser) return;

    let allEvents =
      JSON.parse(
        localStorage.getItem("calendarEvents")
      ) || {};

    allEvents[activeUser.email] = updated;

    localStorage.setItem(
      "calendarEvents",
      JSON.stringify(allEvents)
    );

    setEvents(updated);
  };

  // Save user background image
  const changeBackground = (img) => {
    const activeUser = JSON.parse(
      localStorage.getItem("activeUser")
    );

    if (!activeUser) return;

    setBgImage(img);
    setBgColor("");

    let allBackgrounds =
      JSON.parse(
        localStorage.getItem("calendarBackgrounds")
      ) || {};

    let allColors =
      JSON.parse(
        localStorage.getItem("calendarBgColors")
      ) || {};

    allBackgrounds[activeUser.email] = img;
    delete allColors[activeUser.email];

    localStorage.setItem(
      "calendarBackgrounds",
      JSON.stringify(allBackgrounds)
    );

    localStorage.setItem(
      "calendarBgColors",
      JSON.stringify(allColors)
    );
  };

  // Save user background color
  const changeBgColor = (selectedColor) => {
    const activeUser = JSON.parse(
      localStorage.getItem("activeUser")
    );

    if (!activeUser) return;

    setBgColor(selectedColor);
    setBgImage("");

    let allColors =
      JSON.parse(
        localStorage.getItem("calendarBgColors")
      ) || {};

    let allBackgrounds =
      JSON.parse(
        localStorage.getItem("calendarBackgrounds")
      ) || {};

    allColors[activeUser.email] = selectedColor;
    delete allBackgrounds[activeUser.email];

    localStorage.setItem(
      "calendarBgColors",
      JSON.stringify(allColors)
    );

    localStorage.setItem(
      "calendarBackgrounds",
      JSON.stringify(allBackgrounds)
    );
  };

  const formatDate = (date) => {
    const d = new Date(date);
    return d.toISOString().split("T")[0];
  };

  const openDate = (day) => {
    const key = formatDate(day);
    setSelectedDate(key);
    setText(events[key]?.text || "");
    setColor(events[key]?.color || COLORS[0]);
  };

  const saveEvent = () => {
    if (!selectedDate) return;

    const updated = {
      ...events,
      [selectedDate]: {
        text,
        color
      }
    };

    saveEvents(updated);
    setSelectedDate(null);
    setText("");
  };

  const deleteEvent = () => {
    if (!selectedDate) return;

    const updated = { ...events };
    delete updated[selectedDate];

    saveEvents(updated);
    setSelectedDate(null);
    setText("");
  };

  const changeMonth = (offset) => {
    setCurrentDate((prev) => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + offset);
      return newDate;
    });
  };

  const getDaysInMonth = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1);
    const startIndex = firstDay.getDay();

    return Array.from({ length: 42 }, (_, i) => {
      return new Date(year, month, i - startIndex + 1);
    });
  };

  const days = getDaysInMonth();

  return (
    <>
      <Navbar />

      <div
        className="calendar-page"
        style={{
          backgroundImage: bgImage
            ? `url(${bgImage})`
            : "none",
          backgroundColor:
            bgColor || "#f8f9fa",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "100vh"
        }}
      >
        {/* Header */}
        <div className="calendar-header">
          <button onClick={() => changeMonth(-1)}>
            ◀
          </button>

          <h2>
            {currentDate.toLocaleString(
              "default",
              {
                month: "long",
                year: "numeric"
              }
            )}
          </h2>

          <button onClick={() => changeMonth(1)}>
            ▶
          </button>
        </div>

        {/* Customize */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "20px",
            position: "relative"
          }}
        >
          <Button
  variant="secondary"
  onClick={() =>
    setShowBackgrounds(!showBackgrounds)
  }
>
  Customize
</Button>

          {showBackgrounds && (
            <div
              style={{
                position: "absolute",
                top: "60px",
                background: "white",
                padding: "12px",
                borderRadius: "12px",
                width: "280px",
                zIndex: 9999,
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(3,1fr)",
                  gap: "10px"
                }}
              >
                {BACKGROUNDS.map(
                  (img, index) => (
                    <img
                      key={index}
                      src={img}
                      alt="bg"
                      onClick={() => {
                        changeBackground(
                          img
                        );
                        setShowBackgrounds(
                          false
                        );
                      }}
                      style={{
                        width: "70px",
                        height: "70px",
                        cursor: "pointer",
                        borderRadius: "10px"
                      }}
                    />
                  )
                )}
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent:
                    "center",
                  gap: "10px",
                  marginTop: "15px"
                }}
              >
                {COLORS.map((c) => (
                  <div
                    key={c}
                    onClick={() => {
                      changeBgColor(c);
                      setShowBackgrounds(
                        false
                      );
                    }}
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "50%",
                      background: c,
                      cursor: "pointer"
                      
                    }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Week Days */}
        <div className="calendar-grid">
          {[
            "Sun",
            "Mon",
            "Tue",
            "Wed",
            "Thu",
            "Fri",
            "Sat"
          ].map((d) => (
            <div
              className="day-name"
              key={d}
            >
              {d}
            </div>
          ))}

          {/* Calendar Days */}
          {days.map((day, i) => {
            const key = formatDate(day);
            const event = events[key];

            return (
              <div
                key={i}
                className="calendar-cell"
                onClick={() =>
                  openDate(day)
                }
              >
                <span>
                  {day.getMonth() ===
                  currentDate.getMonth()
                    ? day.getDate()
                    : ""}
                </span>

                {event && (
                  <div
                    style={{
                      background:
                        event.color,
                      fontSize: "11px",
                      padding: "4px",
                      borderRadius: "8px"
                    }}
                  >
                    {event.text.slice(
                      0,
                      10
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Modal */}
        {selectedDate && (
          <div className="calendar-modal">
            <div className="modal-content">
              <h3>{selectedDate}</h3>

              <textarea
                value={text}
                onChange={(e) =>
                  setText(
                    e.target.value
                  )
                }
                placeholder="Write event..."
              />

              <div
                style={{
                  display: "flex",
                  gap: "8px",
                  marginTop: "10px"
                }}
              >
                {COLORS.map((c) => (
                  <div
                    key={c}
                    onClick={() =>
                      setColor(c)
                    }
                    style={{
                      width: "20px",
                      height: "20px",
                      borderRadius:
                        "50%",
                      background: c,
                      cursor: "pointer"
                    }}
                  />
                ))}
              </div>

              <div
  style={{
    display: "flex",
    gap: "8px",
    marginTop: "15px",
    justifyContent: "center",
    flexWrap: "wrap"
  }}
>
  <button
    onClick={saveEvent}
    style={{
      padding: "8px 16px",
      fontSize: "14px",
      background: "#ffffff",
      color: "#333",
      border: "1px solid #ddd",
      borderRadius: "8px",
      cursor: "pointer",
      minWidth: "80px",
      fontWeight: "500"
    }}
  >
    Save
  </button>

  <button
    onClick={deleteEvent}
    style={{
      padding: "8px 16px",
      fontSize: "14px",
      background: "#ffffff",
      color: "#333",
      border: "1px solid #ddd",
      borderRadius: "8px",
      cursor: "pointer",
      minWidth: "80px",
      fontWeight: "500"
    }}
  >
    Delete
  </button>

  <button
    onClick={() => setSelectedDate(null)}
    style={{
      padding: "8px 16px",
      fontSize: "14px",
      background: "#ffffff",
      color: "#333",
      border: "1px solid #ddd",
      borderRadius: "8px",
      cursor: "pointer",
      minWidth: "80px",
      fontWeight: "500"
    }}
  >
    Close
  </button>
</div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default JournalCalendar;