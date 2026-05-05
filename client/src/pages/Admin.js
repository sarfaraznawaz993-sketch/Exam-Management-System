import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Tabs,
  Tab,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Grid,
  Card,
  CardContent,
  TextField,
  CircularProgress,
} from "@mui/material";

function Admin({ user, onLogout }) {
  const navigate = useNavigate();

  const [tab, setTab] = useState(0);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    questionText: "",
    options: ["", "", "", ""],
    correctAnswer: "",
  });

  // 🔐 Protect route
  useEffect(() => {
    if (!user || (user.role !== "admin" && user.role !== "teacher")) {
      navigate("/");
    }
  }, [user, navigate]);

  // 📥 Fetch questions
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        setLoading(true);
        const res = await fetch("http://localhost:5000/api/questions/all");
        const data = await res.json();
        setQuestions(data);
      } catch (err) {
        console.error("Error fetching questions", err);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...form.options];
    newOptions[index] = value;
    setForm({ ...form, options: newOptions });
  };

  // ➕ Add question
  const handleSubmit = async () => {
    if (
      !form.questionText ||
      form.options.includes("") ||
      !form.correctAnswer
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:5000/api/questions/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          createdBy: user._id,
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      setQuestions([...questions, data.q]);

      // ✅ Reset form
      setForm({
        questionText: "",
        options: ["", "", "", ""],
        correctAnswer: "",
      });

      alert("Question added successfully");
    } catch (err) {
      console.error(err);
      alert("Error adding question");
    } finally {
      setLoading(false);
    }
  };

  // ❌ Delete question
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/questions/delete/${id}`, {
        method: "DELETE",
      });

      setQuestions(questions.filter((q) => q._id !== id));
    } catch (err) {
      console.error("Delete error", err);
    }
  };

  return (
    <>
      {/* Header */}
      <AppBar position="static">
        <Toolbar style={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h6">Admin Dashboard</Typography>

          <div>
            <Typography style={{ marginRight: "10px", display: "inline" }}>
              {user?.name}
            </Typography>

            <Button color="inherit" onClick={onLogout}>
              Logout
            </Button>
          </div>
        </Toolbar>
      </AppBar>

      {/* Tabs */}
      <Tabs value={tab} onChange={(e, val) => setTab(val)} centered>
        <Tab label="Add Question" />
        <Tab label="View Questions" />
      </Tabs>

      <Container style={{ marginTop: "20px" }}>
        {loading && <CircularProgress />}

        {/* ADD QUESTION */}
        {tab === 0 && (
          <Card>
            <CardContent>
              <Typography variant="h6">Add Question</Typography>

              <TextField
                fullWidth
                margin="normal"
                label="Question"
                name="questionText"
                value={form.questionText}
                onChange={handleChange}
              />

              <Grid container spacing={1}>
                {form.options.map((opt, i) => (
                  <Grid item xs={6} key={i}>
                    <TextField
                      fullWidth
                      label={`Option ${i + 1}`}
                      value={opt}
                      onChange={(e) => handleOptionChange(i, e.target.value)}
                    />
                  </Grid>
                ))}
              </Grid>

              <TextField
                fullWidth
                margin="normal"
                label="Correct Answer"
                name="correctAnswer"
                value={form.correctAnswer}
                onChange={handleChange}
              />

              <Button
                variant="contained"
                fullWidth
                style={{ marginTop: "10px" }}
                onClick={handleSubmit}
              >
                Add Question
              </Button>
            </CardContent>
          </Card>
        )}

        {/* VIEW QUESTIONS */}
        {tab === 1 && (
          <Card>
            <CardContent>
              <Typography variant="h6">All Questions</Typography>

              {questions.map((q, i) => (
                <div
                  key={q._id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginTop: "10px",
                  }}
                >
                  <span>
                    {i + 1}. {q.questionText}
                  </span>

                  <Button
                    color="error"
                    size="small"
                    onClick={() => handleDelete(q._id)}
                  >
                    Delete
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        )}
      </Container>
    </>
  );
}

export default Admin;
