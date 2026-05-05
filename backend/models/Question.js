const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema(
  {
    questionText: {
      type: String,
      required: true,
      trim: true,
    },

    options: {
      type: [String],
      required: true,
      validate: {
        validator: function (val) {
          return val.length >= 2; // minimum 2 options
        },
        message: "At least 2 options are required",
      },
    },

    correctAnswer: {
      type: String,
      required: true,
      validate: {
        validator: function (val) {
          return this.options.includes(val);
        },
        message: "Correct answer must be one of the options",
      },
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

// Optional: Index for faster queries
questionSchema.index({ createdBy: 1 });

module.exports = mongoose.model("Question", questionSchema);
