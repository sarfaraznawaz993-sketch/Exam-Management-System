import React, { useEffect, useState } from "react";
import "./Exam.css";

import { Pie } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";

Chart.register(ArcElement, Tooltip, Legend);

function Exam({ user, onLogout }) {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [timeLeft, setTimeLeft] = useState(3600); // 2 minutes
  const [isSubmitted, setIsSubmitted] = useState(false);
  useEffect(() => {
    if (isSubmitted) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit(); // auto submit
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isSubmitted]);

  // Fetch questions
  useEffect(() => {
    fetch("http://localhost:5000/api/questions/all")
      .then((res) => res.json())
      .then((data) => setQuestions(data));
  }, []);

  const handleSelect = (qid, option) => {
    setAnswers({ ...answers, [qid]: option });
  };

  const handleSubmit = () => {
    setIsSubmitted(true);

    fetch("http://localhost:5000/api/result/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ answers }),
    })
      .then((res) => res.json())
      .then((data) => {
        setResult({
          ...data,
          questions: questions,
          answers: answers,
        });
      });
  };

  const currentQuestion = questions[currentIndex];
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

        <h3>Answer Review</h3>

        {result.questions.map((q, index) => {
          const userAns = result.answers[q._id];
          const isCorrect = userAns === q.correctAnswer;

          return (
            <div key={q._id} className="review-card">
              <p>
                <strong>
                  {index + 1}. {q.questionText}
                </strong>
              </p>

              {q.options.map((opt, i) => (
                <div
                  key={i}
                  className={`review-option 
                  ${opt === q.correctAnswer ? "correct" : ""}
                  ${opt === userAns && opt !== q.correctAnswer ? "wrong" : ""}
                `}
                >
                  {opt}
                </div>
              ))}

              <p>Your Answer: {userAns || "Not Attempted"}</p>

              <p>Correct Answer: {q.correctAnswer}</p>
            </div>
          );
        })}

        <button onClick={() => window.location.reload()}>Restart Exam</button>
      </div>
    );
  }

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
        {/* Warning message */}
        {timeLeft <= 10 && !isSubmitted && (
          <p style={{ color: "red", fontWeight: "bold" }}>
            ⚠ Hurry up! Time is almost over!
          </p>
        )}
        {/* LEFT SIDE - QUESTION */}
        <div className="left-panel">
          {currentQuestion && (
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
                  onClick={() => {
                    if (!isSubmitted) handleSelect(currentQuestion._id, opt);
                  }}
                >
                  {opt}
                </div>
              ))}
            </div>
          )}

          {/* Navigation buttons */}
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

          {/* Submit */}
          <button className="submit-btn" onClick={handleSubmit}>
            Submit Exam
          </button>

          {/* Result */}
          {result && (
            <div className="result">
              Score: {result.score} / {result.total}
            </div>
          )}
        </div>

        {/* RIGHT SIDE - QUESTION NUMBERS */}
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
