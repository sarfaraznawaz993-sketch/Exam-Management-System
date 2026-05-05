const express = require("express"); // ✅ ADD THIS
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

const questionRoutes = require("./routes/question");
app.use("/api/questions", questionRoutes);

const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);

const resultRoutes = require("./routes/result");
app.use("/api/result", resultRoutes);

mongoose
  .connect("mongodb://127.0.0.1:27017/exam-system")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
