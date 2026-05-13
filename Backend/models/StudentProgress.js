const mongoose = require("mongoose");

const quizAttemptSchema = new mongoose.Schema({
  quizId: {
    type: String,
    required: true,
  },
  answers: [{
    questionId: String,
    selectedOption: Number,
    isCorrect: Boolean,
  }],
  score: {
    type: Number,
    default: 0,
  },
  percentage: {
    type: Number,
    default: 0,
  },
  passed: {
    type: Boolean,
    default: false,
  },
  completedAt: {
    type: Date,
    default: Date.now,
  },
});

const sectionProgressSchema = new mongoose.Schema({
  sectionId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  sectionTitle: {
    type: String,
    required: true,
  },
  isCompleted: {
    type: Boolean,
    default: false,
  },
  isUnlocked: {
    type: Boolean,
    default: false,
  },
  quizAttempts: [quizAttemptSchema],
  lastQuizPassed: {
    type: Boolean,
    default: false,
  },
  materialsViewed: [{
    materialId: String,
    viewedAt: Date,
  }],
  completedAt: {
    type: Date,
  },
});

const studentProgressSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },
    sections: [sectionProgressSchema],
    overallProgress: {
      type: Number,
      default: 0,
    },
    startedAt: {
      type: Date,
      default: Date.now,
    },
    lastAccessedAt: {
      type: Date,
      default: Date.now,
    },
    completedAt: {
      type: Date,
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// Compound index for unique student-course progress
studentProgressSchema.index({ studentId: 1, courseId: 1 }, { unique: true });

module.exports = mongoose.model("StudentProgress", studentProgressSchema);