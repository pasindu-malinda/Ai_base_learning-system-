
// const express = require("express");
// const {
//   createCourse,
//   getInstructorCourses,
//   getCourseById,
//   updateCourse,
//   deleteCourse,
//   getCourseStudents,
//   uploadCoverPhoto,
//   addVideo,
//   removeVideo,
// } = require("../controllers/courseController");
// const { protectInstructor } = require("../middleware/auth");

// const router = express.Router();

// // All routes require instructor authentication
// router.use(protectInstructor);

// // Course CRUD operations
// router.get("/", getInstructorCourses);
// router.post("/", createCourse);
// router.get("/:id", getCourseById);
// router.put("/:id", updateCourse);
// router.delete("/:id", deleteCourse);
// router.get("/:id/students", getCourseStudents);

// // Cover photo and video routes
// router.put("/:courseId/cover-photo", uploadCoverPhoto);
// router.post("/:courseId/videos", addVideo);
// router.delete("/:courseId/videos/:videoId", removeVideo);

// module.exports = router;

const express = require("express");
const {
  createCourse,
  getInstructorCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
  getCourseStudents,
  uploadCoverPhoto,
  addVideo,
  removeVideo,
  addSection,
  updateSection,
  deleteSection,
  addSectionMaterial,
  removeSectionMaterial,
  addQuizToSection,
  updateQuiz,
  removeQuizFromSection,
} = require("../controllers/courseController");
const { protectInstructor } = require("../middleware/auth");

const router = express.Router();

// All routes require instructor authentication
router.use(protectInstructor);

// Course CRUD operations
router.get("/", getInstructorCourses);
router.post("/", createCourse);
router.get("/:id", getCourseById);
router.put("/:id", updateCourse);
router.delete("/:id", deleteCourse);
router.get("/:id/students", getCourseStudents);

// Cover photo route
router.put("/:courseId/cover-photo", uploadCoverPhoto);

// Legacy video routes
router.post("/:courseId/videos", addVideo);
router.delete("/:courseId/videos/:videoId", removeVideo);

// Section routes
router.post("/:courseId/sections", addSection);
router.put("/:courseId/sections/:sectionId", updateSection);
router.delete("/:courseId/sections/:sectionId", deleteSection);

// Section material routes
router.post("/:courseId/sections/:sectionId/materials", addSectionMaterial);
router.delete("/:courseId/sections/:sectionId/materials/:materialId", removeSectionMaterial);

// Section quiz routes
router.post("/:courseId/sections/:sectionId/quiz", addQuizToSection);
router.put("/:courseId/sections/:sectionId/quiz", updateQuiz);
router.delete("/:courseId/sections/:sectionId/quiz", removeQuizFromSection);

module.exports = router;