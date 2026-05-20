import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const [openMenu, setOpenMenu] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  const loggedIn = localStorage.getItem("loggedIn");

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setOpenMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogin = () => {
    if (!loggedIn) navigate("/login");
    else {
      localStorage.removeItem("loggedIn");
      navigate("/");
    }
  };

  return (
    <nav className="navbar">

      <h2 className="logo">🌸 MindBloom AI</h2>

      <div className="nav-links">

        <Link to="/home">Home</Link>

        <Link to="/chat">AI Chat</Link>

        <Link to="/profile">Profile</Link>

        <Link to="/help">Emergency Help</Link>
         {/*ADD NAVBAR LINK*/}

        <Link to="/pet">Pet Companion</Link>
        {/* LOGIN / LOGOUT */}
        <span onClick={handleLogin} style={{ cursor: "pointer" }}>
          {loggedIn ? "Logout" : "Login"}
        </span>

        {/* DROPDOWN */}
        {loggedIn && (
          <div className="menu-wrapper" ref={menuRef}>

            <span
              className="myspace-btn"
              onClick={() => setOpenMenu(!openMenu)}
            >
              My space ✨
            </span>

            {openMenu && (
              <div className="dropdown-menu">

                <Link to="/dashboard" onClick={() => setOpenMenu(false)}>
                  Journal
                </Link>

                <Link to="/insights" onClick={() => setOpenMenu(false)}>
                  Insights
                </Link>


                <Link to="/quiz" onClick={() => setOpenMenu(false)}>
                  Mood Quiz
                </Link>

                 <Link to="/journals" onClick={() => setOpenMenu(false)}>
                        View All Journals
                       </Link>
                     
                     <Link to="/calendar" onClick={() => setOpenMenu(false)}>
                        Journal Calendar
                       </Link>
                      
                      <Link to="/todo" onClick={() => setOpenMenu(false)}>
  Sticky Notes Todo
</Link>


              </div>
            )}

          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;