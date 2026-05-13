


// const express = require("express");
// const {
//   registerInstructor,
//   loginInstructor,
//   getMe,
//   updateProfile,
//   changePassword,
//   logoutInstructor
// } = require("../controllers/instructorController");
// const { protectInstructor } = require("../middleware/auth");

// const router = express.Router();

// // Public routes
// router.post("/register", registerInstructor);
// router.post("/login", loginInstructor);

// // Private routes (require authentication)
// router.get("/me", protectInstructor, getMe);
// router.put("/me", protectInstructor, updateProfile);
// router.put("/change-password", protectInstructor, changePassword);
// router.post("/logout", protectInstructor, logoutInstructor);

// module.exports = router;


const express = require("express");
const multer = require("multer");
const path = require("path");
const {
  registerInstructor,
  loginInstructor,
  getMe,
  updateProfile,
  updateFullProfile,
  changePassword,
  logoutInstructor,
  uploadProfileImage
} = require("../controllers/instructorController");
const { protectInstructor } = require("../middleware/auth");

const router = express.Router();

// Configure multer for profile image upload
const profileStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/profiles/");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|webp/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);
  
  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error("Only images are allowed (jpeg, jpg, png, gif, webp)"));
  }
};

const uploadProfile = multer({
  storage: profileStorage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: fileFilter,
});

// Public routes
router.post("/register", registerInstructor);
router.post("/login", loginInstructor);

// Private routes (require authentication)
router.get("/me", protectInstructor, getMe);
router.put("/me", protectInstructor, updateProfile);
router.put("/me/full", protectInstructor, updateFullProfile); // New: Update full profile with all fields
router.put("/change-password", protectInstructor, changePassword);
router.post("/logout", protectInstructor, logoutInstructor);
router.post("/upload-profile-image", protectInstructor, uploadProfile.single("profileImage"), uploadProfileImage); // New: Upload profile image

module.exports = router;