const express = require("express");
const router = express.Router();
const Question = require("../models/Question");
const jwt = require("jsonwebtoken");

const JWT_SECRET = "your_secret_key";

// =====================
// 🔐 Middleware: Verify token (FIXED)
// =====================
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  // 🔥 Extract token from "Bearer <token>"
  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Invalid token format" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // contains id + role
    next();
  } catch (err) {
    console.log("JWT ERROR:", err.message); // debug (optional)
    return res.status(401).json({ message: "Invalid token" });
  }
};

// =====================
// ➕ Create question (Teacher/Admin only)
// =====================
router.post("/add", authMiddleware, async (req, res) => {
  const { questionText, options, correctAnswer } = req.body;

  try {
    if (req.user.role !== "admin" && req.user.role !== "teacher") {
      return res.status(403).json({ message: "Unauthorized" });
    }

    const q = new Question({
      questionText,
      options,
      correctAnswer,
      createdBy: req.user.id,
    });

    await q.save();

    res.json({ message: "Question added", q });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// =====================
// 📥 Get all questions (Student)
// =====================
router.get("/all", authMiddleware, async (req, res) => {
  try {
    const questions = await Question.find();

    // ❗ Hide correctAnswer
    const filtered = questions.map((q) => ({
      _id: q._id,
      questionText: q.questionText,
      options: q.options,
    }));

    res.json(filtered);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// =====================
// ❌ Delete question (Admin only)
// =====================
router.delete("/delete/:id", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Only admin can delete" });
    }

    await Question.findByIdAndDelete(req.params.id);

    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
