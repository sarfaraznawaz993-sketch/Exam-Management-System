const express = require("express");
const router = express.Router();
const Question = require("../models/Question");
const jwt = require("jsonwebtoken");

const JWT_SECRET = "your_secret_key";

// 🔐 FIXED Middleware
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1]; // 🔥 VERY IMPORTANT

  if (!token) {
    return res.status(401).json({ message: "Invalid token format" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    console.log("JWT ERROR:", err.message);
    return res.status(401).json({ message: "Invalid token" });
  }
};

// ✅ Submit route
router.post("/submit", authMiddleware, async (req, res) => {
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
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
