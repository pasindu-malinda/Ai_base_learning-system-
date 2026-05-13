


// const mongoose = require("mongoose");
// const bcrypt = require("bcryptjs");

// const studentSchema = new mongoose.Schema(
// {
//   name: {
//     type: String,
//     required: [true, "Please add name"]
//   },

//   email: {
//     type: String,
//     required: [true, "Please add email"],
//     unique: true,
//     lowercase: true
//   },

//   password: {
//     type: String,
//     required: [true, "Please add password"],
//     minlength: 6,
//     select: false
//   },

//   role: {
//     type: String,
//     default: "student"
//   },

//   profileImage: {
//     type: String,
//     default: ""
//   },

//   educationStatus: {
//     type: String,
//     enum: ["High School", "Undergraduate", "Graduate", "Post Graduate", "Working Professional", "Other"],
//     default: ""
//   },

//   major: {
//     type: String,
//     default: ""
//   },

//   interestedCourseType: {
//     type: String,
//     enum: ["Programming", "Design", "Business", "Marketing", "Photography", "Music", "Language", "All"],
//     default: "All"
//   },

//   bio: {
//     type: String,
//     default: ""
//   },

//   enrolledCourses: [
//     {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Course"
//     }
//   ]
// },
// { timestamps: true }
// );

// // HASH PASSWORD
// studentSchema.pre("save", async function () {
//   if (!this.isModified("password")) return;
//   const salt = await bcrypt.genSalt(10);
//   this.password = await bcrypt.hash(this.password, salt);
// });

// // MATCH PASSWORD
// studentSchema.methods.matchPassword = async function (enteredPassword) {
//   return await bcrypt.compare(enteredPassword, this.password);
// };

// module.exports = mongoose.model("Student", studentSchema);



const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const studentSchema = new mongoose.Schema(
{
  name: {
    type: String,
    required: [true, "Please add name"]
  },

  email: {
    type: String,
    required: [true, "Please add email"],
    unique: true,
    lowercase: true
  },

  password: {
    type: String,
    required: [true, "Please add password"],
    minlength: 6,
    select: false
  },

  role: {
    type: String,
    default: "student"
  },

  profileImage: {
    type: String,
    default: ""
  },

  educationStatus: {
    type: String,
    enum: ["High School", "Undergraduate", "Graduate", "Post Graduate", "Working Professional", "Other", ""],
    default: ""
  },

  major: {
    type: String,
    default: ""
  },

  interestedCourseType: {
    type: String,
    enum: ["Programming", "Design", "Business", "Marketing", "Photography", "Music", "Language", "All", ""],
    default: "All"
  },

  bio: {
    type: String,
    default: ""
  },

  enrolledCourses: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course"
    }
  ]
},
{ timestamps: true }
);

// HASH PASSWORD
studentSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// MATCH PASSWORD
studentSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("Student", studentSchema);