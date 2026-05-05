const mongoose = require("mongoose");
const Question = require("./models/Question");

mongoose.connect("mongodb://127.0.0.1:27017/exam-system");

const questions = [];

for (let i = 1; i <= 50; i++) {
  questions.push({
    questionText: `Sample Question ${i}: What is ${i} + ${i}?`,
    options: [`${i}`, `${i * 2}`, `${i + 1}`, `${i + 3}`],
    correctAnswer: `${i * 2}`,
  });
}

const seedData = async () => {
  try {
    await Question.deleteMany(); // optional (clear old data)
    await Question.insertMany(questions);
    console.log("✅ 50 Questions Inserted");
    process.exit();
  } catch (err) {
    console.log(err);
  }
};

seedData();
