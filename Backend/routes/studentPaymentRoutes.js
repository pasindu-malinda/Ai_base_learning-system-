// const express = require("express");
// const multer = require("multer");
// const path = require("path");
// const fs = require("fs");
// const {
//   getAdminBankDetails,
//   initiateStudentPayment,
//   uploadPaymentScreenshot,
//   getMyPaymentRequests,
//   getAllPaymentRequests,
//   getPaymentRequestDetails,
//   approvePayment,
//   rejectPayment,
//   createBankDetails,
//   getAllBankDetails,
//   updateBankDetails,
//   deleteBankDetails,
// } = require("../controllers/studentPaymentController");
// const { protectStudent, protectAdmin } = require("../middleware/auth");

// const router = express.Router();

// // Ensure upload directory exists
// const paymentDir = "uploads/payments";
// if (!fs.existsSync(paymentDir)) {
//   fs.mkdirSync(paymentDir, { recursive: true });
// }

// // Configure multer for payment screenshots
// const paymentStorage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, paymentDir);
//   },
//   filename: (req, file, cb) => {
//     const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
//     cb(null, uniqueSuffix + path.extname(file.originalname));
//   },
// });

// const paymentUpload = multer({
//   storage: paymentStorage,
//   limits: { fileSize: 5 * 1024 * 1024 },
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

// // Student routes
// router.get("/bank-details", protectStudent, getAdminBankDetails);
// router.post("/initiate", protectStudent, initiateStudentPayment);
// router.post("/:paymentId/screenshot", protectStudent, paymentUpload.single("screenshot"), uploadPaymentScreenshot);
// router.get("/my-requests", protectStudent, getMyPaymentRequests);

// // Admin routes
// router.get("/admin/all", protectAdmin, getAllPaymentRequests);
// router.get("/admin/:id", protectAdmin, getPaymentRequestDetails);
// router.put("/admin/:id/approve", protectAdmin, approvePayment);
// router.put("/admin/:id/reject", protectAdmin, rejectPayment);
// router.post("/admin/bank-details", protectAdmin, createBankDetails);
// router.get("/admin/bank-details", protectAdmin, getAllBankDetails);
// router.put("/admin/bank-details/:id", protectAdmin, updateBankDetails);
// router.delete("/admin/bank-details/:id", protectAdmin, deleteBankDetails);

// module.exports = router;


const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const {
  getAdminBankDetails,
  initiateStudentPayment,
  uploadPaymentScreenshot,
  getMyPaymentRequests,
  getAllPaymentRequests,
  getPaymentRequestDetails,
  approvePayment,
  rejectPayment,
  createBankDetails,
  getAllBankDetails,
  updateBankDetails,
  deleteBankDetails,
} = require("../controllers/studentPaymentController");
const { protectStudent, protectAdmin } = require("../middleware/auth");

const router = express.Router();

// Ensure upload directory exists
const paymentDir = "uploads/payments";
if (!fs.existsSync(paymentDir)) {
  fs.mkdirSync(paymentDir, { recursive: true });
}

// Configure multer for payment screenshots
const paymentStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, paymentDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const paymentUpload = multer({
  storage: paymentStorage,
  limits: { fileSize: 5 * 1024 * 1024 },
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

// ==================== STUDENT ROUTES ====================
router.get("/bank-details", protectStudent, getAdminBankDetails);
router.post("/initiate", protectStudent, initiateStudentPayment);
router.post("/:paymentId/screenshot", protectStudent, paymentUpload.single("screenshot"), uploadPaymentScreenshot);
router.get("/my-requests", protectStudent, getMyPaymentRequests);

// ==================== ADMIN ROUTES ====================
// IMPORTANT: Specific routes MUST come before parameterized routes
router.get("/admin/all", protectAdmin, getAllPaymentRequests);
router.get("/admin/bank-details", protectAdmin, getAllBankDetails);
router.post("/admin/bank-details", protectAdmin, createBankDetails);
router.put("/admin/bank-details/:id", protectAdmin, updateBankDetails);
router.delete("/admin/bank-details/:id", protectAdmin, deleteBankDetails);
router.get("/admin/:id", protectAdmin, getPaymentRequestDetails);
router.put("/admin/:id/approve", protectAdmin, approvePayment);
router.put("/admin/:id/reject", protectAdmin, rejectPayment);

module.exports = router;