import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";
function TeacherRegister() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.password) {
      setError("All fields are required");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...form, role: "teacher" }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      alert("Teacher Registered Successfully!");
      navigate("/"); // redirect to login
    } catch (err) {
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {/* Back button */}
        <button onClick={() => navigate("/")} style={{ marginBottom: "10px" }}>
          ← Back
        </button>

        <h2>Teacher Registration</h2>

        {/* Error */}
        {error && <p className="error-text">{error}</p>}

        <input name="name" placeholder="Full Name" onChange={handleChange} />

        <input name="email" placeholder="Email" onChange={handleChange} />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button onClick={handleSubmit} disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
      </div>
    </div>
  );
}

export default TeacherRegister;
