const express = require("express");
const router = express.Router();
const Question = require("../models/Question");

// ➕ Create question (Teacher/Admin)
router.post("/add", async (req, res) => {
  const { questionText, options, correctAnswer, createdBy } = req.body;

  try {
    const q = new Question({ questionText, options, correctAnswer, createdBy });
    await q.save();
    res.json({ message: "Question added", q });
  } catch (err) {
    res.status(500).json(err);
  }
});

// 📥 Get all questions (for exam)
router.get("/all", async (req, res) => {
  try {
    const questions = await Question.find();
    res.json(questions);
  } catch (err) {
    res.status(500).json(err);
  }
});

//Delete questions
router.delete("/delete/:id", async (req, res) => {
  await Question.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
