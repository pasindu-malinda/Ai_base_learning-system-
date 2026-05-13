


// const express = require("express");
// const router = express.Router();
// const multer = require("multer");
// const path = require("path");
// const fs = require("fs");
// const {
//   registerStudent,
//   loginStudent,
//   getStudentProfile,
//   getAllCourses,
//   getCourseDetails,
//   enrollCourse,
//   getMyCourses,
//   initiatePayment,
//   confirmPayment,
//   getPaymentHistory,
//   updateProfile,
//   changePassword,
//   getCourseMaterials,
//   uploadProfileImage,
//   updateCompleteProfile,
//   getCompleteProfile,
//   getAllStudentsForAdmin,
//   getStudentDetailsForAdmin,
//   getStudentProgress,
//   submitQuiz,
//   // IMPORTANT: Add these new AI functions
//   aiSearchCourses,
//   getPersonalizedRecommendations,
//   getSimilarCourses,
//   getPublicCourses,
// } = require("../controllers/studentController");
// const { protectStudent, protectAdmin } = require("../middleware/auth");

// // Ensure upload directory exists
// const profileDir = "uploads/profiles";
// if (!fs.existsSync(profileDir)) {
//   fs.mkdirSync(profileDir, { recursive: true });
// }

// // Configure multer for profile images
// const profileStorage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, profileDir);
//   },
//   filename: (req, file, cb) => {
//     const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
//     cb(null, uniqueSuffix + path.extname(file.originalname));
//   },
// });

// const profileUpload = multer({
//   storage: profileStorage,
//   limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
//   fileFilter: (req, file, cb) => {
//     const allowedTypes = /jpeg|jpg|png|gif/;
//     const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
//     const mimetype = allowedTypes.test(file.mimetype);
//     if (mimetype && extname) {
//       return cb(null, true);
//     } else {
//       cb(new Error("Only images are allowed"));
//     }
//   },
// });

// // ==================== PUBLIC ROUTES ====================
// router.post("/register", registerStudent);
// router.post("/login", loginStudent);

// // ==================== PROTECTED STUDENT ROUTES ====================

// // Profile routes
// router.get("/profile", protectStudent, getStudentProfile);
// router.get("/complete-profile", protectStudent, getCompleteProfile);
// router.put("/profile", protectStudent, updateProfile);
// router.put("/complete-profile", protectStudent, updateCompleteProfile);
// router.put("/change-password", protectStudent, changePassword);
// router.post("/upload-profile-image", protectStudent, profileUpload.single("profileImage"), uploadProfileImage);

// // Course browsing and enrollment
// router.get("/courses", protectStudent, getAllCourses);
// router.get("/courses/:id", protectStudent, getCourseDetails);
// router.get("/courses/:courseId/materials", protectStudent, getCourseMaterials);
// router.get("/my-courses", protectStudent, getMyCourses);
// router.post("/enroll", protectStudent, enrollCourse);

// // Payment routes
// router.post("/payment/initiate", protectStudent, initiatePayment);
// router.post("/payment/confirm", protectStudent, confirmPayment);
// router.get("/payment-history", protectStudent, getPaymentHistory);

// // Progress and Quiz routes
// router.get("/progress/:courseId", protectStudent, getStudentProgress);
// router.post("/quiz/submit", protectStudent, submitQuiz);

// // ==================== AI-POWERED RECOMMENDATION ROUTES ====================
// router.get("/ai-search", protectStudent, aiSearchCourses);
// router.get("/personalized-recommendations", protectStudent, getPersonalizedRecommendations);
// router.get("/similar-courses/:courseId", protectStudent, getSimilarCourses);

// // ==================== ADMIN ROUTES ====================
// router.get("/admin/all", protectAdmin, getAllStudentsForAdmin);
// router.get("/admin/:id", protectAdmin, getStudentDetailsForAdmin);


// // Public routes (no authentication required)
// router.get("/public-courses", getPublicCourses);





// module.exports = router;



const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const {
  registerStudent,
  loginStudent,
  getStudentProfile,
  getAllCourses,
  getCourseDetails,
  enrollCourse,
  getMyCourses,
  initiatePayment,
  confirmPayment,
  getPaymentHistory,
  updateProfile,
  changePassword,
  getCourseMaterials,
  uploadProfileImage,
  updateCompleteProfile,
  getCompleteProfile,
  getAllStudentsForAdmin,
  getStudentDetailsForAdmin,
  getStudentProgress,
  submitQuiz,
  aiSearchCourses,
  getPersonalizedRecommendations,
  getSimilarCourses,
  getPublicCourses,
  getInstructorDetails,  // ADD THIS LINE
} = require("../controllers/studentController");
const { protectStudent, protectAdmin } = require("../middleware/auth");

// Ensure upload directory exists
const profileDir = "uploads/profiles";
if (!fs.existsSync(profileDir)) {
  fs.mkdirSync(profileDir, { recursive: true });
}

// Configure multer for profile images
const profileStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, profileDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const profileUpload = multer({
  storage: profileStorage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error("Only images are allowed"));
    }
  },
});

// ==================== PUBLIC ROUTES ====================
router.post("/register", registerStudent);
router.post("/login", loginStudent);

// ==================== PROTECTED STUDENT ROUTES ====================

// Profile routes
router.get("/profile", protectStudent, getStudentProfile);
router.get("/complete-profile", protectStudent, getCompleteProfile);
router.put("/profile", protectStudent, updateProfile);
router.put("/complete-profile", protectStudent, updateCompleteProfile);
router.put("/change-password", protectStudent, changePassword);
router.post("/upload-profile-image", protectStudent, profileUpload.single("profileImage"), uploadProfileImage);

// Course browsing and enrollment
router.get("/courses", protectStudent, getAllCourses);
router.get("/courses/:id", protectStudent, getCourseDetails);
router.get("/courses/:courseId/materials", protectStudent, getCourseMaterials);
router.get("/my-courses", protectStudent, getMyCourses);
router.post("/enroll", protectStudent, enrollCourse);

// Payment routes
router.post("/payment/initiate", protectStudent, initiatePayment);
router.post("/payment/confirm", protectStudent, confirmPayment);
router.get("/payment-history", protectStudent, getPaymentHistory);

// Progress and Quiz routes
router.get("/progress/:courseId", protectStudent, getStudentProgress);
router.post("/quiz/submit", protectStudent, submitQuiz);

// ==================== AI-POWERED RECOMMENDATION ROUTES ====================
router.get("/ai-search", protectStudent, aiSearchCourses);
router.get("/personalized-recommendations", protectStudent, getPersonalizedRecommendations);
router.get("/similar-courses/:courseId", protectStudent, getSimilarCourses);

// ==================== ADMIN ROUTES ====================
router.get("/admin/all", protectAdmin, getAllStudentsForAdmin);
router.get("/admin/:id", protectAdmin, getStudentDetailsForAdmin);

// Public routes (no authentication required)
router.get("/public-courses", getPublicCourses);

// Instructor details route - ADD THIS ROUTE (make sure it's after protectStudent middleware)
router.get("/instructors/:instructorId", protectStudent, getInstructorDetails);

module.exports = router;