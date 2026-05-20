import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [gender, setGender] = useState("");

  // DOB STATES
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");

  const handleSignup = () => {
  if (!name || !email || !password || !gender || !day || !month || !year) {
    alert("Please fill all fields");
    return;
  }

  const dob = `${day}-${month}-${year}`;

  const user = {
    name,
    email,
    password,
    gender,
    dob,
    createdAt: new Date().toISOString()
  };

  // store multiple users
  let users = JSON.parse(localStorage.getItem("users")) || [];

  const existingUser = users.find(
    (u) => u.email === email
  );

  if (existingUser) {
    alert("User already exists");
    return;
  }

  users.push(user);

  localStorage.setItem("users", JSON.stringify(users));

  // current logged in user
  localStorage.setItem(
    "activeUser",
    JSON.stringify(user)
  );

  localStorage.setItem("loggedIn", "true");

  alert("Signup successful 💜");
  navigate("/home");
};

  // generate days
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  // months
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];

  // years
  const currentYear = new Date().getFullYear();
  const years = Array.from(
    { length: currentYear - 1900 + 1 },
    (_, i) => currentYear - i
  );

  return (
    <div className="auth-page">
      <div className="auth-container">

        <h2>Create Account</h2>

        {/* NAME */}
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* PASSWORD */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* GENDER */}
        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
        >
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>

        {/* DOB CUSTOM (DD - MM - YYYY) */}
        <div style={{ display: "flex", gap: "10px" }}>

          {/* DAY */}
          <select value={day} onChange={(e) => setDay(e.target.value)}>
            <option value="">DD</option>
            {days.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>

          {/* MONTH */}
          <select value={month} onChange={(e) => setMonth(e.target.value)}>
            <option value="">MM</option>
            {months.map((m, i) => (
              <option key={i} value={m}>
                {m}
              </option>
            ))}
          </select>

          {/* YEAR */}
          <select value={year} onChange={(e) => setYear(e.target.value)}>
            <option value="">YYYY</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>

        </div>

        <button onClick={handleSignup}>
          Signup
        </button>

      </div>
    </div>
  );
}

export default Signup;