import React, { useEffect, useState } from "react";
import { Tabs, Tab } from "@mui/material";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Grid,
  Card,
  CardContent,
  TextField,
} from "@mui/material";

function Admin({ user, onLogout }) {
  const [tab, setTab] = useState(0);
  const [questions, setQuestions] = useState([]);
  const [form, setForm] = useState({
    questionText: "",
    options: ["", "", "", ""],
    correctAnswer: "",
  });

  // fetch questions
  useEffect(() => {
    fetch("http://localhost:5000/api/questions/all")
      .then((res) => res.json())
      .then((data) => setQuestions(data));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...form.options];
    newOptions[index] = value;
    setForm({ ...form, options: newOptions });
  };

  const handleSubmit = async () => {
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
    alert("Question added");

    // refresh list
    setQuestions([...questions, data.q]);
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

      <Tabs value={tab} onChange={(e, newValue) => setTab(newValue)} centered>
        <Tab label="Add Question" />
        <Tab label="View Questions" />
      </Tabs>

      <Container style={{ marginTop: "20px" }}>
        {/* ✅ ADD STATS HERE */}
        {/* ADD QUESTION TAB */}
        {tab === 0 && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6">Add Question</Typography>

                  <TextField
                    fullWidth
                    margin="normal"
                    label="Question"
                    name="questionText"
                    onChange={handleChange}
                  />

                  <Grid container spacing={1}>
                    {form.options.map((opt, i) => (
                      <Grid item xs={6} key={i}>
                        <TextField
                          fullWidth
                          label={`Option ${i + 1}`}
                          onChange={(e) =>
                            handleOptionChange(i, e.target.value)
                          }
                        />
                      </Grid>
                    ))}
                  </Grid>

                  <TextField
                    fullWidth
                    margin="normal"
                    label="Correct Answer"
                    name="correctAnswer"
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
            </Grid>
          </Grid>
        )}

        {/* VIEW QUESTIONS TAB */}
        {tab === 1 && (
          <Grid container spacing={3}>
            <Grid item xs={12}>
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
                        onClick={async () => {
                          await fetch(
                            `http://localhost:5000/api/questions/delete/${q._id}`,
                            { method: "DELETE" },
                          );
                          setQuestions(
                            questions.filter((item) => item._id !== q._id),
                          );
                        }}
                      >
                        Delete
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        )}
        {/* 👇 YOUR EXISTING MAIN GRID */}
        <Grid container spacing={3}>
          {/* Add Question */}
          <Grid item xs={12} md={6}>
            {/* your add question card */}
          </Grid>

          {/* Question List */}
          <Grid item xs={12} md={6}>
            {/* your list */}
          </Grid>
        </Grid>
      </Container>
    </>
  );
}

export default Admin;
