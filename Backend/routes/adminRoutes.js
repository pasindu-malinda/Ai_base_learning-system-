
// const express = require("express");
// const {
//   registerAdmin,
//   loginAdmin,
//   getPendingCourses,
//   getApprovedCourses,
//   getCourseDetails,
//   approveCourse,
//   rejectCourse,
//   getInstructors,
//   getStudents,
//   getStats,
//   getPaymentRequests,
//   getPaymentRequestDetails,
//   updatePaymentRequestStatus,
//   getApprovedCoursesForPublishing,
//   publishCourseToStudents,
// } = require("../controllers/adminController");
// const { protectAdmin } = require("../middleware/auth");

// const router = express.Router();

// // Public routes
// router.post("/register", registerAdmin);
// router.post("/login", loginAdmin);

// // Protected routes
// router.get("/courses/pending", protectAdmin, getPendingCourses);
// router.get("/courses/approved", protectAdmin, getApprovedCourses);
// router.get("/courses/ready-to-publish", protectAdmin, getApprovedCoursesForPublishing);
// router.get("/courses/:id", protectAdmin, getCourseDetails);
// router.put("/courses/:id/approve", protectAdmin, approveCourse);
// router.put("/courses/:id/reject", protectAdmin, rejectCourse);
// router.put("/courses/:id/publish", protectAdmin, publishCourseToStudents);
// router.get("/instructors", protectAdmin, getInstructors);
// router.get("/students", protectAdmin, getStudents);
// router.get("/stats", protectAdmin, getStats);
// router.get("/payment-requests", protectAdmin, getPaymentRequests);
// router.get("/payment-requests/:id", protectAdmin, getPaymentRequestDetails);
// router.put("/payment-requests/:id/status", protectAdmin, updatePaymentRequestStatus);
// // Add this line with other routes
// router.get("/instructors/:id", protectAdmin, getInstructorById);

// module.exports = router;




const express = require("express");
const {
  registerAdmin,
  loginAdmin,
  getPendingCourses,
  getApprovedCourses,
  getCourseDetails,
  approveCourse,
  rejectCourse,
  getInstructors,
  getInstructorById,  // Add this line
  getStudents,
  getStats,
  getPaymentRequests,
  getPaymentRequestDetails,
  updatePaymentRequestStatus,
  getApprovedCoursesForPublishing,
  publishCourseToStudents,
} = require("../controllers/adminController");
const { protectAdmin } = require("../middleware/auth");

const router = express.Router();

// Public routes
router.post("/register", registerAdmin);
router.post("/login", loginAdmin);

// Protected routes
router.get("/courses/pending", protectAdmin, getPendingCourses);
router.get("/courses/approved", protectAdmin, getApprovedCourses);
router.get("/courses/ready-to-publish", protectAdmin, getApprovedCoursesForPublishing);
router.get("/courses/:id", protectAdmin, getCourseDetails);
router.put("/courses/:id/approve", protectAdmin, approveCourse);
router.put("/courses/:id/reject", protectAdmin, rejectCourse);
router.put("/courses/:id/publish", protectAdmin, publishCourseToStudents);
router.get("/instructors", protectAdmin, getInstructors);
router.get("/instructors/:id", protectAdmin, getInstructorById);  // Add this line - make sure it's before the students route if order matters
router.get("/students", protectAdmin, getStudents);
router.get("/stats", protectAdmin, getStats);
router.get("/payment-requests", protectAdmin, getPaymentRequests);
router.get("/payment-requests/:id", protectAdmin, getPaymentRequestDetails);
router.put("/payment-requests/:id/status", protectAdmin, updatePaymentRequestStatus);

module.exports = router;

