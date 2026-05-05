import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

function Login({ setUser }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.email || !form.password) {
      setError("Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      // Save user
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setUser(data.user);

      // Redirect based on role
      if (data.user.role === "student") {
        navigate("/exam");
      } else {
        navigate("/admin");
      }
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Welcome Back</h2>

        {/* Error Message */}
        {error && <p style={{ color: "red" }}>{error}</p>}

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

        <button onClick={handleSubmit} disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        {/* Register Section */}
        <div className="role-section">
          <h3>New here? Register as</h3>

          <div className="role-cards">
            <div
              className="role-card"
              onClick={() => navigate("/student-register")}
            >
              <h2>🎓</h2>
              <p>Student</p>
            </div>

            <div
              className="role-card"
              onClick={() => navigate("/teacher-register")}
            >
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
