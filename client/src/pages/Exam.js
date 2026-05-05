import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Exam.css";
import { Pie } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";

Chart.register(ArcElement, Tooltip, Legend);

function Exam({ user, onLogout }) {
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(3600);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);

  // 📥 Fetch questions
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const token = localStorage.getItem("token");

        console.log("TOKEN:", token);

        const res = await fetch("http://localhost:5000/api/questions/all", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        console.log("API RESPONSE:", data);

        if (Array.isArray(data)) {
          setQuestions(data);
        } else {
          console.error("API error:", data);
          setQuestions([]);
        }
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  // 🧠 Select answer
  const handleSelect = (qid, option) => {
    if (isSubmitted) return;
    setAnswers((prev) => ({ ...prev, [qid]: option }));
  };

  // 📤 Submit exam
  const handleSubmit = useCallback(async () => {
    try {
      setIsSubmitted(true);

      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/result/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // 🔥 FIXED
        },
        body: JSON.stringify({ answers }),
      });

      const data = await res.json();

      console.log("RESULT API:", data);

      setResult({
        ...data,
        questions,
        answers,
      });
    } catch (err) {
      console.error("Submit error:", err);
    }
  }, [answers, questions]);

  // ⏱ Timer
  useEffect(() => {
    if (isSubmitted) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isSubmitted, handleSubmit]);

  const currentQuestion = questions[currentIndex];

  // ⏳ Loading
  if (loading) return <h2 style={{ textAlign: "center" }}>Loading Exam...</h2>;

  // ❌ No questions
  if (!questions.length)
    return <h2 style={{ textAlign: "center" }}>No questions found</h2>;

  // 📊 RESULT PAGE
  if (result) {
    const chartData = {
      labels: ["Correct", "Wrong"],
      datasets: [
        {
          data: [result.score, result.total - result.score],
          backgroundColor: ["#4caf50", "#f44336"],
        },
      ],
    };

    return (
      <div className="result-page">
        <h2>Exam Result</h2>

        <h3
          style={{
            color: result.score / result.total >= 0.5 ? "green" : "red",
          }}
        >
          {result.score / result.total >= 0.5 ? "✅ Passed" : "❌ Failed"}
        </h3>

        <p>Answered: {Object.keys(result.answers).length}</p>
        <p>Not Answered: {result.total - Object.keys(result.answers).length}</p>

        <div className="result-card">
          <p>Total: {result.total}</p>
          <p>Score: {result.score}</p>
          <p>Percentage: {Math.round((result.score / result.total) * 100)}%</p>
        </div>

        <div style={{ width: "300px", margin: "20px auto" }}>
          <Pie data={chartData} />
        </div>

        <button onClick={() => navigate("/")}>Go Home</button>
      </div>
    );
  }

  // 🧾 EXAM PAGE
  return (
    <>
      <div className="header">
        <span>Online Exam System</span>
        <span>{user?.name}</span>

        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <span className={`timer ${timeLeft <= 10 ? "danger" : ""}`}>
            ⏱ {Math.floor(timeLeft / 60)}:
            {(timeLeft % 60).toString().padStart(2, "0")}
          </span>

          <button onClick={onLogout}>Logout</button>
        </div>
      </div>

      <div className="main-layout">
        <div className="left-panel">
          <div className="card">
            <p>
              <strong>
                Question {currentIndex + 1} of {questions.length}
              </strong>
            </p>

            <p>{currentQuestion.questionText}</p>

            {currentQuestion.options.map((opt, i) => (
              <div
                key={i}
                className={`option ${
                  answers[currentQuestion._id] === opt ? "selected" : ""
                }`}
                onClick={() => handleSelect(currentQuestion._id, opt)}
              >
                {opt}
              </div>
            ))}
          </div>

          <div className="nav-buttons">
            <button
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex(currentIndex - 1)}
            >
              Previous
            </button>

            <button
              disabled={currentIndex === questions.length - 1}
              onClick={() => setCurrentIndex(currentIndex + 1)}
            >
              Next
            </button>
          </div>

          <button className="submit-btn" onClick={handleSubmit}>
            Submit Exam
          </button>
        </div>

        <div className="right-panel">
          <h3>Questions</h3>

          <div className="question-grid">
            {questions.map((q, index) => (
              <div
                key={q._id}
                className={`q-number ${
                  answers[q._id] ? "answered" : ""
                } ${index === currentIndex ? "active" : ""}`}
                onClick={() => setCurrentIndex(index)}
              >
                {index + 1}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Exam;
