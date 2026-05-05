import React, { useState } from "react";
import "./Login.css";

function Login({ setUser, setPage }) {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (data.user) {
      localStorage.setItem("user", JSON.stringify(data.user));
      setUser(data.user);
    } else {
      alert(data.message || "Login failed");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Welcome Back</h2>

        <input
          name="email"
          placeholder="Email Address"
          onChange={handleChange}
        />

        <div style={{ position: "relative" }}>
          <input
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            onChange={handleChange}
          />

          <span
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: "absolute",
              right: "10px",
              top: "12px",
              cursor: "pointer",
              fontSize: "12px",
            }}
          >
            {showPassword ? "Hide" : "Show"}
          </span>
        </div>

        <button onClick={handleSubmit}>Login</button>

        {/* Role Selection */}
        <div className="role-section">
          <h3>New here? Register as</h3>

          <div className="role-cards">
            <div className="role-card" onClick={() => setPage("student")}>
              <h2>🎓</h2>
              <p>Student</p>
            </div>

            <div className="role-card" onClick={() => setPage("teacher")}>
              <h2>👨‍🏫</h2>
              <p>Teacher</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
