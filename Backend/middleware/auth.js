


// // Add this to your existing auth.js file

// // Protect routes for admin
// const jwt = require("jsonwebtoken");
// const Instructor = require("../models/Instructor");
// const Student = require("../models/Student");
// const Admin = require("../models/Admin");

// // Protect routes for instructors
// exports.protectInstructor = async (req, res, next) => {
//   let token;

//   if (
//     req.headers.authorization &&
//     req.headers.authorization.startsWith("Bearer")
//   ) {
//     token = req.headers.authorization.split(" ")[1];
//   }

//   if (!token) {
//     return res.status(401).json({
//       success: false,
//       message: "Not authorized to access this route",
//     });
//   }

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     const instructor = await Instructor.findById(decoded.id);

//     if (!instructor) {
//       return res.status(401).json({
//         success: false,
//         message: "Instructor not found",
//       });
//     }

//     req.user = instructor;
//     next();
//   } catch (error) {
//     return res.status(401).json({
//       success: false,
//       message: "Not authorized to access this route",
//     });
//   }
// };

// // Protect routes for students
// exports.protectStudent = async (req, res, next) => {
//   let token;

//   if (
//     req.headers.authorization &&
//     req.headers.authorization.startsWith("Bearer")
//   ) {
//     token = req.headers.authorization.split(" ")[1];
//   }

//   if (!token) {
//     return res.status(401).json({
//       success: false,
//       message: "Not authorized to access this route",
//     });
//   }

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     const student = await Student.findById(decoded.id);

//     if (!student) {
//       return res.status(401).json({
//         success: false,
//         message: "Student not found",
//       });
//     }

//     req.user = student;
//     next();
//   } catch (error) {
//     return res.status(401).json({
//       success: false,
//       message: "Not authorized to access this route",
//     });
//   }
// };

// // Protect routes for admin
// exports.protectAdmin = async (req, res, next) => {
//   let token;

//   if (
//     req.headers.authorization &&
//     req.headers.authorization.startsWith("Bearer")
//   ) {
//     token = req.headers.authorization.split(" ")[1];
//   }

//   if (!token) {
//     return res.status(401).json({
//       success: false,
//       message: "Not authorized to access this route",
//     });
//   }

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     const admin = await Admin.findById(decoded.id);

//     if (!admin) {
//       return res.status(401).json({
//         success: false,
//         message: "Admin not found",
//       });
//     }

//     req.user = admin;
//     next();
//   } catch (error) {
//     return res.status(401).json({
//       success: false,
//       message: "Not authorized to access this route",
//     });
//   }
// };


const jwt = require("jsonwebtoken");
const Instructor = require("../models/Instructor");
const Student = require("../models/Student");
const Admin = require("../models/Admin");

// Protect routes for instructors
exports.protectInstructor = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Not authorized to access this route",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const instructor = await Instructor.findById(decoded.id);

    if (!instructor) {
      return res.status(401).json({
        success: false,
        message: "Instructor not found",
      });
    }

    req.user = instructor;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Not authorized to access this route",
    });
  }
};

// Protect routes for students
exports.protectStudent = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Not authorized to access this route",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const student = await Student.findById(decoded.id);

    if (!student) {
      return res.status(401).json({
        success: false,
        message: "Student not found",
      });
    }

    req.user = student;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Not authorized to access this route",
    });
  }
};

// Protect routes for admin
exports.protectAdmin = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Not authorized to access this route",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const admin = await Admin.findById(decoded.id);

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Admin not found",
      });
    }

    req.user = admin;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Not authorized to access this route",
    });
  }
};