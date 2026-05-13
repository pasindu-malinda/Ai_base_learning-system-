// const express = require("express");
// const multer = require("multer");
// const path = require("path");
// const { protectInstructor } = require("../middleware/auth");

// const router = express.Router();

// // Configure multer for file storage
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     if (file.fieldname === "coverPhoto") {
//       cb(null, "uploads/covers/");
//     } else {
//       cb(null, "uploads/materials/");
//     }
//   },
//   filename: (req, file, cb) => {
//     const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
//     cb(null, uniqueSuffix + path.extname(file.originalname));
//   },
// });

// const fileFilter = (req, file, cb) => {
//   const allowedTypes = /jpeg|jpg|png|gif|pdf|ppt|pptx|mp4|webm|mov|avi|mkv/;
//   const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
//   const mimetype = allowedTypes.test(file.mimetype);
  
//   if (mimetype && extname) {
//     return cb(null, true);
//   } else {
//     cb(new Error("Only images, PDFs, PPTs, and videos are allowed"));
//   }
// };

// const upload = multer({
//   storage: storage,
//   limits: { fileSize: 200 * 1024 * 1024 }, // 200MB limit for videos
//   fileFilter: fileFilter,
// });

// // Upload cover photo
// router.post("/cover-photo", protectInstructor, upload.single("coverPhoto"), async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({ success: false, message: "No file uploaded" });
//     }
    
//     const fileUrl = `/uploads/covers/${req.file.filename}`;
//     res.json({
//       success: true,
//       message: "Cover photo uploaded successfully",
//       url: fileUrl,
//     });
//   } catch (error) {
//     console.error("Upload cover photo error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// });

// // Upload course material (video, pdf, ppt, image)
// router.post("/material", protectInstructor, upload.single("material"), async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({ success: false, message: "No file uploaded" });
//     }
    
//     const fileUrl = `/uploads/materials/${req.file.filename}`;
//     const mimeType = req.file.mimetype;
    
//     let type = "file";
//     if (mimeType.startsWith("video/")) {
//       type = "video";
//     } else if (mimeType.startsWith("image/")) {
//       type = "image";
//     } else if (mimeType === "application/pdf") {
//       type = "pdf";
//     } else if (mimeType.includes("presentation") || mimeType.includes("powerpoint")) {
//       type = "ppt";
//     }
    
//     res.json({
//       success: true,
//       message: "File uploaded successfully",
//       url: fileUrl,
//       type: type,
//       name: req.file.originalname,
//     });
//   } catch (error) {
//     console.error("Upload material error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// });

// module.exports = router;


const express = require("express");
const multer = require("multer");
const path = require("path");
const { protectInstructor, protectStudent } = require("../middleware/auth");
const Student = require("../models/Student");

const router = express.Router();

// Configure multer for file storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === "coverPhoto") {
      cb(null, "uploads/covers/");
    } else if (file.fieldname === "profileImage") {
      cb(null, "uploads/profiles/");
    } else {
      cb(null, "uploads/materials/");
    }
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|pdf|ppt|pptx|mp4|webm|mov|avi|mkv/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);
  
  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error("Only images, PDFs, PPTs, and videos are allowed"));
  }
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 200 * 1024 * 1024 }, // 200MB limit for videos
  fileFilter: fileFilter,
});

// Upload cover photo
router.post("/cover-photo", protectInstructor, upload.single("coverPhoto"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }
    
    const fileUrl = `/uploads/covers/${req.file.filename}`;
    res.json({
      success: true,
      message: "Cover photo uploaded successfully",
      url: fileUrl,
    });
  } catch (error) {
    console.error("Upload cover photo error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Upload course material (video, pdf, ppt, image)
router.post("/material", protectInstructor, upload.single("material"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }
    
    const fileUrl = `/uploads/materials/${req.file.filename}`;
    const mimeType = req.file.mimetype;
    
    let type = "file";
    if (mimeType.startsWith("video/")) {
      type = "video";
    } else if (mimeType.startsWith("image/")) {
      type = "image";
    } else if (mimeType === "application/pdf") {
      type = "pdf";
    } else if (mimeType.includes("presentation") || mimeType.includes("powerpoint")) {
      type = "ppt";
    }
    
    res.json({
      success: true,
      message: "File uploaded successfully",
      url: fileUrl,
      type: type,
      name: req.file.originalname,
    });
  } catch (error) {
    console.error("Upload material error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Upload profile image for student
router.post("/profile-image", protectStudent, upload.single("profileImage"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }
    
    const fileUrl = `/uploads/profiles/${req.file.filename}`;
    
    // Update student's profile image in database
    const student = await Student.findById(req.user.id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    
    // Delete old profile image if exists
    if (student.profileImage) {
      const oldImagePath = path.join(__dirname, "..", student.profileImage);
      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
    }
    
    student.profileImage = fileUrl;
    await student.save();
    
    res.json({
      success: true,
      message: "Profile image uploaded successfully",
      url: fileUrl,
    });
  } catch (error) {
    console.error("Upload profile image error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;