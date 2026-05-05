import React, { useState } from "react";
import "./Login.css"; // reuse same styles

function StudentRegister({ setPage }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    await fetch("http://localhost:5000/api/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ...form, role: "student" }),
    });

    alert("Student Registered! Please login.");
    setPage("login");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <button
          onClick={() => setPage("login")}
          style={{ marginBottom: "10px" }}
        >
          ← Back
        </button>

        <h2>Student Registration</h2>

        <input name="name" placeholder="Full Name" onChange={handleChange} />

        <input name="email" placeholder="Email" onChange={handleChange} />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button onClick={handleSubmit}>Register</button>
      </div>
    </div>
  );
}

export default StudentRegister;
