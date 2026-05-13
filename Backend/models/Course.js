


// const mongoose = require("mongoose");

// const courseSchema = new mongoose.Schema(
//   {
//     instructorId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Instructor",
//       required: true,
//     },
//     title: {
//       type: String,
//       required: [true, "Course title is required"],
//       trim: true,
//     },
//     type: {
//       type: String,
//       required: [true, "Course type is required"],
//       enum: ["Programming", "Design", "Business", "Marketing", "Photography", "Music", "Language"],
//     },
//     benefits: {
//       type: String,
//       required: [true, "Course benefits are required"],
//     },
//     ageLimit: {
//       type: String,
//       default: "All ages",
//     },
//     whatStudentsAchieve: {
//       type: String,
//       default: "",
//     },
//     pricingType: {
//       type: String,
//       enum: ["free", "paid"],
//       default: "free",
//     },
//     price: {
//       type: Number,
//       default: 0,
//       min: 0,
//     },
//     instructorPrice: {
//       type: Number,
//       default: 0,
//       min: 0,
//     },
//     studentPrice: {
//       type: Number,
//       default: 0,
//       min: 0,
//     },
//     coverPhoto: {
//       type: String,
//       default: "",
//     },
//     materials: [
//       {
//         type: { type: String, enum: ["pdf", "ppt", "image", "video"] },
//         name: { type: String },
//         url: { type: String },
//       },
//     ],
//     status: {
//       type: String,
//       enum: ["draft", "pending", "approved", "rejected", "published"],
//       default: "draft",
//     },
//     isPublishedToStudents: {
//       type: Boolean,
//       default: false,
//     },
//     publishedAt: {
//       type: Date,
//     },
//     rejectionReason: {
//       type: String,
//       default: "",
//     },
//     approvedAt: {
//       type: Date,
//     },
//     approvedBy: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Admin",
//     },
//     enrolledStudents: [
//       {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "Student",
//       },
//     ],
//     purchases: [
//       {
//         studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
//         amount: Number,
//         purchasedAt: { type: Date, default: Date.now },
//       },
//     ],
//     rating: {
//       type: Number,
//       default: 0,
//       min: 0,
//       max: 5,
//     },
//     totalReviews: {
//       type: Number,
//       default: 0,
//     },
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Course", courseSchema);


const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  questionText: {
    type: String,
    required: true,
  },
  options: [{
    type: String,
    required: true,
  }],
  correctAnswer: {
    type: Number, // index of correct option (0-3)
    required: true,
  },
  explanation: {
    type: String,
    default: "",
  },
});

const quizSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: "",
  },
  questions: [questionSchema],
  passingScore: {
    type: Number,
    default: 70, // percentage
  },
  timeLimit: {
    type: Number, // in minutes, 0 means no limit
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const sectionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: "",
  },
  order: {
    type: Number,
    default: 0,
  },
  materials: [
    {
      type: { type: String, enum: ["pdf", "ppt", "image", "video"] },
      name: { type: String },
      url: { type: String },
      duration: { type: String, default: "" }, // for videos
    },
  ],
  quiz: {
    type: quizSchema,
    default: null,
  },
  isLocked: {
    type: Boolean,
    default: true, // locked until previous section quiz is passed
  },
});

const courseSchema = new mongoose.Schema(
  {
    instructorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Instructor",
      required: true,
    },
    title: {
      type: String,
      required: [true, "Course title is required"],
      trim: true,
    },
    type: {
      type: String,
      required: [true, "Course type is required"],
      enum: ["Programming", "Design", "Business", "Marketing", "Photography", "Music", "Language"],
    },
    benefits: {
      type: String,
      required: [true, "Course benefits are required"],
    },
    ageLimit: {
      type: String,
      default: "All ages",
    },
    whatStudentsAchieve: {
      type: String,
      default: "",
    },
    pricingType: {
      type: String,
      enum: ["free", "paid"],
      default: "free",
    },
    price: {
      type: Number,
      default: 0,
      min: 0,
    },
    instructorPrice: {
      type: Number,
      default: 0,
      min: 0,
    },
    studentPrice: {
      type: Number,
      default: 0,
      min: 0,
    },
    coverPhoto: {
      type: String,
      default: "",
    },
    sections: [sectionSchema],
    // Legacy materials field for backward compatibility
    materials: [
      {
        type: { type: String, enum: ["pdf", "ppt", "image", "video"] },
        name: { type: String },
        url: { type: String },
      },
    ],
    status: {
      type: String,
      enum: ["draft", "pending", "approved", "rejected", "published"],
      default: "draft",
    },
    isPublishedToStudents: {
      type: Boolean,
      default: false,
    },
    publishedAt: {
      type: Date,
    },
    rejectionReason: {
      type: String,
      default: "",
    },
    approvedAt: {
      type: Date,
    },
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
    },
    enrolledStudents: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
      },
    ],
    purchases: [
      {
        studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
        amount: Number,
        purchasedAt: { type: Date, default: Date.now },
      },
    ],
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    totalReviews: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Course", courseSchema);