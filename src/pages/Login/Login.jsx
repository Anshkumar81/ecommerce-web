import React, { useState } from "react";
import "./Login.css";
import Navbar from "../Navbar/Navbar";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Login function
  const handleLogin = () => {
    if (!email || !password) {
      alert("Please fill all fields!");
      return;
    }

    // Simple local login logic
    localStorage.setItem("auth", "true");
    alert("Login Successful!");

    // Redirect to Home page
    window.location.href = "/home";  
  };

  return (
    <>
    <Navbar />
    <div className="auth-container">
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>

      <p>
        Don't have an account? <a href="/signup">Signup</a>
      </p>
    </div>
    </>
  );
}

export default Login;
