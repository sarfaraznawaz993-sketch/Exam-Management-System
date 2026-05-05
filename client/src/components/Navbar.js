import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Load user from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null); // update UI instantly
    navigate("/");
  };

  return (
    <div style={styles.nav}>
      <h2 style={styles.logo}>Exam System</h2>

      <div>
        <Link to="/" style={styles.link}>
          Home
        </Link>

        {user && user.role === "student" && (
          <Link to="/exam" style={styles.link}>
            Exam
          </Link>
        )}

        {user && (user.role === "teacher" || user.role === "admin") && (
          <Link to="/admin" style={styles.link}>
            Admin
          </Link>
        )}

        {!user ? (
          <Link to="/" style={styles.link}>
            Login
          </Link>
        ) : (
          <button onClick={handleLogout} style={styles.btn}>
            Logout
          </button>
        )}
      </div>
    </div>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 25px",
    background: "#1e293b",
    color: "white",
  },
  logo: {
    margin: 0,
  },
  link: {
    marginLeft: "20px",
    color: "white",
    textDecoration: "none",
    fontWeight: "500",
  },
  btn: {
    marginLeft: "20px",
    padding: "6px 12px",
    cursor: "pointer",
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "5px",
  },
};

export default Navbar;
