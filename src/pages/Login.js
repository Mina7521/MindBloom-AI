import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
  let users = JSON.parse(
    localStorage.getItem("users")
  ) || [];

  const foundUser = users.find(
    (user) =>
      user.email === email &&
      user.password === password
  );

  if (!foundUser) {
    alert("Invalid credentials");
    return;
  }

  localStorage.setItem(
    "activeUser",
    JSON.stringify(foundUser)
  );

  localStorage.setItem("loggedIn", "true");

  navigate("/home");
};

  return (
    <div className="auth-page">
      <div className="auth-container">

        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>
          Login
        </button>

      </div>
    </div>
  );
}

export default Login;