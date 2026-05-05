const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema(
  {
    questionText: String,
    options: [String], // ["A", "B", "C", "D"]
    correctAnswer: String, // must match one of options
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Question", questionSchema);
