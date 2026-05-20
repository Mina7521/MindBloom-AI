import React, { useState, useEffect, useRef } from "react";
import Navbar from "../components/Navbar";
import Button from "../components/Button";
import {
  FaTrash,
  FaEdit,
  FaBold,
  FaItalic,
  FaUnderline,
  FaListUl,
  FaListOl,
  FaCheckSquare,
  FaEllipsisV
} from "react-icons/fa";

function TodoBoard() {
  const [lists, setLists] = useState([]);
  const [activeListId, setActiveListId] = useState(null);
  const [showStylePanel, setShowStylePanel] = useState(false);

  const editorRef = useRef(null);

  const noteColors = [
    "#f8d7da",
    "#fff3cd",
    "#d4edda",
    "#d1ecf1",
    "#f3d9fa",
    "#f5e6cc"
  ];

  const backgroundImages = [
    {
      name: "Landscape",
      url:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb"
    },
    {
      name: "Flowers",
      url:
        "https://images.unsplash.com/photo-1490750967868-88aa4486c946"
    },
    {
      name: "Mountains",
      url:
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b"
    },
    {
      name: "Sky",
      url:
        "https://images.unsplash.com/photo-1503264116251-35a269479413"
    },
    {
      name: "Aesthetic",
      url:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
    }
  ];

  useEffect(() => {
    const activeUser = JSON.parse(
  localStorage.getItem("activeUser")
);

const allTodos =
  JSON.parse(localStorage.getItem("todoLists")) || {};

const saved =
  allTodos[activeUser?.email] || [];

    setLists(saved);

    if (saved.length > 0) {
      setActiveListId(saved[0].id);
    }
  }, []);

  const saveLists = (updated) => {
    setLists(updated);
    localStorage.setItem(
      "todoLists",
      JSON.stringify(updated)
    );
  };

  const createList = () => {
    const title = prompt("Enter note title:");

    if (!title) return;

    const newList = {
      id: Date.now(),
      title,
      notesContent: "",
      color: noteColors[0],
      backgroundImage: "",
      paperStyle: "plain"
    };

    const updated = [...lists, newList];
    saveLists(updated);
    setActiveListId(newList.id);
  };

  const deleteList = (id) => {
    const updated = lists.filter(
      (list) => list.id !== id
    );

    saveLists(updated);

    if (updated.length > 0) {
      setActiveListId(updated[0].id);
    } else {
      setActiveListId(null);
    }
  };

  const editList = (id) => {
    setActiveListId(id);

    setTimeout(() => {
      editorRef.current?.focus();
    }, 200);
  };

  const updateNotesContent = (
    id,
    content
  ) => {
    const updated = lists.map((list) =>
      list.id === id
        ? {
            ...list,
            notesContent: content
          }
        : list
    );

    saveLists(updated);
  };

  const updateStyle = (
    key,
    value
  ) => {
    const updated = lists.map((list) => {
      if (list.id === activeList.id) {
        if (key === "color") {
          return {
            ...list,
            color: value,
            backgroundImage: ""
          };
        }

        if (key === "backgroundImage") {
          return {
            ...list,
            backgroundImage: value
          };
        }

        return {
          ...list,
          [key]: value
        };
      }

      return list;
    });

    saveLists(updated);
  };

  const applyCommand = (cmd) => {
    document.execCommand(cmd);
  };

  const addChecklist = () => {
    document.execCommand(
      "insertHTML",
      false,
      `<div><input type="checkbox"/> Checklist item</div>`
    );
  };

  const activeList = lists.find(
    (list) => list.id === activeListId
  );

  return (
    <>
      <Navbar />

      <div className="todo-page">
        <div className="todo-header">
          <h2>📝 Cute Planner Todo</h2>

          <Button
  variant="primary"
  className="create-btn"
  onClick={createList}
>
  + Create Note
</Button>
        </div>

        <div className="todo-container">

          {/* Sidebar */}
          <div className="todo-sidebar">
            {lists.map((list) => (
              <div
                key={list.id}
                className={`todo-tab ${
                  activeListId === list.id
                    ? "active"
                    : ""
                }`}
              >
                <div
                  className="note-preview"
                  onClick={() =>
                    setActiveListId(
                      list.id
                    )
                  }
                >
                  {list.backgroundImage ? (
                    <img
                      src={
                        list.backgroundImage
                      }
                      alt="preview"
                    />
                  ) : (
                    <div
                      className="color-preview"
                      style={{
                        background:
                          list.color
                      }}
                    />
                  )}

                  <span>
                    {list.title}
                  </span>
                </div>

                <div className="note-icons">
                  <FaEdit
                    onClick={() =>
                      editList(
                        list.id
                      )
                    }
                  />
                  <FaTrash
                    onClick={() =>
                      deleteList(
                        list.id
                      )
                    }
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Main Note */}
          <div className="todo-board">
            {activeList && (
              <div
                className={`sticky-note ${activeList.paperStyle}`}
                style={{
                  backgroundColor:
                    activeList.color,
                  backgroundImage:
                    activeList.backgroundImage
                      ? `url(${activeList.backgroundImage})`
                      : "none"
                }}
              >
                <h3>
                  {activeList.title}
                </h3>

                {/* Toolbar */}
                <div className="toolbar">
                  <FaBold
                    onClick={() =>
                      applyCommand(
                        "bold"
                      )
                    }
                  />
                  <FaItalic
                    onClick={() =>
                      applyCommand(
                        "italic"
                      )
                    }
                  />
                  <FaUnderline
                    onClick={() =>
                      applyCommand(
                        "underline"
                      )
                    }
                  />
                  <FaListUl
                    onClick={() =>
                      applyCommand(
                        "insertUnorderedList"
                      )
                    }
                  />
                  <FaListOl
                    onClick={() =>
                      applyCommand(
                        "insertOrderedList"
                      )
                    }
                  />
                  <FaCheckSquare
                    onClick={
                      addChecklist
                    }
                  />
                  <FaEllipsisV
                    onClick={() =>
                      setShowStylePanel(
                        !showStylePanel
                      )
                    }
                  />
                </div>

                {/* Style Panel */}
                {showStylePanel && (
                  <div className="style-panel">
                    <h4>
                      Note Style
                    </h4>

                    {/* Colors */}
                    <h5>Colors</h5>
                    <div className="color-options">
                      {noteColors.map(
                        (color) => (
                          <span
                            key={
                              color
                            }
                            className={`color-circle ${
                              activeList.color ===
                              color
                                ? "selected-option"
                                : ""
                            }`}
                            style={{
                              backgroundColor:
                                color
                            }}
                            onClick={() =>
                              updateStyle(
                                "color",
                                color
                              )
                            }
                          />
                        )
                      )}
                    </div>

                    {/* Images */}
                    <h5>Images</h5>
                    <div className="image-options">
                      {backgroundImages.map(
                        (img) => (
                          <div
                            key={
                              img.name
                            }
                            className={`image-card ${
                              activeList.backgroundImage ===
                              img.url
                                ? "selected-option"
                                : ""
                            }`}
                            onClick={() =>
                              updateStyle(
                                "backgroundImage",
                                img.url
                              )
                            }
                          >
                            <img
                              src={
                                img.url
                              }
                              alt={
                                img.name
                              }
                            />
                          </div>
                        )
                      )}
                    </div>

                

                    <button
                      className="apply-btn"
                      onClick={() =>
                        setShowStylePanel(
                          false
                        )
                      }
                    >
                      Apply
                    </button>
                  </div>
                )}

                {/* Editor */}
                <div
                  ref={editorRef}
                  contentEditable
                  className="note-editor"
                  suppressContentEditableWarning
                  dangerouslySetInnerHTML={{
                    __html:
                      activeList.notesContent
                  }}
                  onInput={(e) =>
                    updateNotesContent(
                      activeList.id,
                      e.currentTarget
                        .innerHTML
                    )
                  }
                />

                <button
                  className="save-btn"
                  onClick={() =>
                    alert(
                      "Note saved successfully"
                    )
                  }
                >
                  Save Note
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default TodoBoard;