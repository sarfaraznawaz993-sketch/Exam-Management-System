import React, { useEffect, useState } from "react";
import Login from "./Login";
import Exam from "./Exam";
import Admin from "./Admin";
import StudentRegister from "./StudentRegister";
import TeacherRegister from "./TeacherRegister";

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("login");

  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  if (page === "student") return <StudentRegister setPage={setPage} />;
  if (page === "teacher") return <TeacherRegister setPage={setPage} />;

  return (
    <>
      {!user ? (
        <Login setUser={setUser} setPage={setPage} />
      ) : user.role === "teacher" || user.role === "admin" ? (
        <Admin user={user} onLogout={handleLogout} />
      ) : (
        <Exam user={user} onLogout={handleLogout} />
      )}
    </>
  );
}

export default App;
