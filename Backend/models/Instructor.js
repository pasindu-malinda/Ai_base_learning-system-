

// const mongoose = require("mongoose");
// const bcrypt = require("bcryptjs");

// const instructorSchema = new mongoose.Schema(
//   {
//     name: {
//       type: String,
//       required: true,
//     },
//     email: {
//       type: String,
//       required: true,
//       unique: true,
//       lowercase: true,
//     },
//     password: {
//       type: String,
//       required: true,
//       minlength: 6,
//       select: false,
//     },
//     expertise: {
//       type: String,
//       default: "Instructor",
//     },
//     bio: {
//       type: String,
//       default: "",
//     },
//     role: {
//       type: String,
//       default: "instructor",
//     },
//     courses: [
//       {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "Course",
//       },
//     ],
//   },
//   { timestamps: true }
// );

// // HASH PASSWORD
// instructorSchema.pre("save", async function () {
//   if (!this.isModified("password")) return;
//   const salt = await bcrypt.genSalt(10);
//   this.password = await bcrypt.hash(this.password, salt);
// });

// // CHECK PASSWORD
// instructorSchema.methods.matchPassword = async function (enteredPassword) {
//   return await bcrypt.compare(enteredPassword, this.password);
// };

// module.exports = mongoose.model("Instructor", instructorSchema);




const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const instructorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false,
    },
    expertise: {
      type: String,
      default: "Instructor",
    },
    bio: {
      type: String,
      default: "",
    },
    profileImage: {
      type: String,
      default: "",
    },
    // Education history
    education: [
      {
        degree: { type: String, required: true },
        institution: { type: String, required: true },
        year: { type: String },
        description: { type: String },
      }
    ],
    // Teaching areas/specializations
    teachingAreas: [{
      type: String,
    }],
    // Awards and recognition
    awards: [
      {
        title: { type: String, required: true },
        organization: { type: String, required: true },
        year: { type: String },
        description: { type: String },
      }
    ],
    // Contact information
    contactNumber: {
      type: String,
      default: "",
    },
    address: {
      type: String,
      default: "",
    },
    // Social media links
    socialLinks: {
      linkedin: { type: String, default: "" },
      twitter: { type: String, default: "" },
      website: { type: String, default: "" },
      facebook: { type: String, default: "" },
      instagram: { type: String, default: "" },
    },
    role: {
      type: String,
      default: "instructor",
    },
    courses: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
      },
    ],
    // Account status
    isActive: {
      type: Boolean,
      default: true,
    },
    lastLogin: {
      type: Date,
    },
  },
  { timestamps: true }
);

// HASH PASSWORD
instructorSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// CHECK PASSWORD
instructorSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("Instructor", instructorSchema);