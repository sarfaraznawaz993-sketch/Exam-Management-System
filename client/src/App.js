import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import Exam from "./pages/Exam";
import Admin from "./pages/Admin";
import StudentRegister from "./pages/StudentRegister";
import TeacherRegister from "./pages/TeacherRegister";
import Navbar from "./components/Navbar";

function App() {
  const [user, setUser] = useState(undefined);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) {
      setUser(JSON.parse(saved));
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  // 🔐 Reusable Protected Route
  const ProtectedRoute = ({ children, allowedRoles }) => {
    if (user === undefined) {
      return <h2>Loading...</h2>; // 🔥 only while loading
    }

    if (!user) {
      return <Navigate to="/" />;
    }

    if (!allowedRoles.includes(user.role)) {
      return <Navigate to="/" />;
    }

    return children;
  };

  // ⏳ Loading screen (prevents flicker)
  if (loading) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

  return (
    <Router>
      <Navbar />

      <Routes>
        {/* Public */}
        <Route path="/" element={<Login setUser={setUser} />} />
        <Route path="/student-register" element={<StudentRegister />} />
        <Route path="/teacher-register" element={<TeacherRegister />} />

        {/* Protected Exam */}
        <Route
          path="/exam"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <Exam user={user} onLogout={handleLogout} />
            </ProtectedRoute>
          }
        />

        {/* Protected Admin */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin", "teacher"]}>
              <Admin user={user} onLogout={handleLogout} />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
