const mongoose = require("mongoose");
const Question = require("./models/Question");
const User = require("./models/User");

const MONGO_URI = "mongodb://127.0.0.1:27017/exam-system";

// 🔌 Connect DB
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("DB Error:", err));

// Generate questions
const generateQuestions = (userId) => {
  const questions = [];

  for (let i = 1; i <= 50; i++) {
    questions.push({
      questionText: `Sample Question ${i}: What is ${i} + ${i}?`,
      options: [`${i}`, `${i * 2}`, `${i + 1}`, `${i + 3}`],
      correctAnswer: `${i * 2}`,
      createdBy: userId, // 🔥 REQUIRED
    });
  }

  return questions;
};

// Seed function
const seedData = async () => {
  try {
    // 🔍 Find any admin/teacher user
    let user = await User.findOne({ role: { $in: ["admin", "teacher"] } });

    // If not found, create one
    if (!user) {
      user = new User({
        name: "Admin User",
        email: "admin@test.com",
        password: "123456", // will be hashed automatically
        role: "admin",
      });

      await user.save();
      console.log("✅ Admin user created");
    }

    const questions = generateQuestions(user._id);

    await Question.deleteMany(); // optional
    await Question.insertMany(questions);

    console.log("✅ 50 Questions Inserted Successfully");

    process.exit(0);
  } catch (err) {
    console.error("❌ Seed Error:", err);
    process.exit(1);
  }
};

seedData();
