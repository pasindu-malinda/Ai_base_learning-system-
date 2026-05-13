


// const mongoose = require("mongoose");

// const paymentSchema = new mongoose.Schema(
//   {
//     courseId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Course",
//       required: true,
//     },
//     instructorId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Instructor",
//       required: true,
//     },
//     amount: {
//       type: Number,
//       required: true,
//       min: 0,
//     },
//     status: {
//       type: String,
//       enum: ["pending", "completed", "failed"],
//       default: "pending",
//     },
//     paymentDate: {
//       type: Date,
//       default: Date.now,
//     },
//     confirmedAt: {
//       type: Date,
//     },
//     month: {
//       type: String,
//       required: true,
//     },
//     year: {
//       type: Number,
//       required: true,
//     },
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Payment", paymentSchema);

const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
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
    instructorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Instructor",
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    adminCommission: {
      type: Number,
      default: 0,
    },
    instructorEarning: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ["pending", "completed", "failed", "refunded"],
      default: "pending",
    },
    type: {
      type: String,
      enum: ["course_purchase", "instructor_payout"],
      default: "course_purchase",
    },
    paymentDate: {
      type: Date,
      default: Date.now,
    },
    completedAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Payment", paymentSchema);