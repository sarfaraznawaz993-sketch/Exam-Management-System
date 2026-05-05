const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

// =====================
// 🔧 Middleware
// =====================
app.use(cors());
app.use(express.json());

// =====================
// 📦 Routes
// =====================
const authRoutes = require("./routes/auth");
const questionRoutes = require("./routes/question");
const resultRoutes = require("./routes/result");

app.use("/api/auth", authRoutes);
app.use("/api/questions", questionRoutes);
app.use("/api/result", resultRoutes);

// =====================
// 🛑 404 Handler
// =====================
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// =====================
// ⚠️ Global Error Handler
// =====================
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong" });
});

// =====================
// 🔌 Database Connection
// =====================
const MONGO_URI = "mongodb://127.0.0.1:27017/exam-system";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");

    const PORT = 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ DB Connection Error:", err);
  });
