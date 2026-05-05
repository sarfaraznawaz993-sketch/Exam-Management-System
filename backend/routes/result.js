const express = require("express");
const router = express.Router();
const Question = require("../models/Question");

// Submit answers and calculate score
router.post("/submit", async (req, res) => {
  const { answers } = req.body;

  try {
    const questions = await Question.find();

    let score = 0;

    questions.forEach((q) => {
      if (answers[q._id] === q.correctAnswer) {
        score++;
      }
    });

    res.json({
      total: questions.length,
      score: score,
    });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
