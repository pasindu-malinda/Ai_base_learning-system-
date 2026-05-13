const express = require("express");
const router = express.Router();
const {
  submitContactForm,
  getAllContactMessages,
  getContactMessageById,
  updateMessageStatus,
  deleteContactMessage,
  getContactStats,
  bulkUpdateMessages,
} = require("../controllers/contactController");
const { protectAdmin } = require("../middleware/auth");

// Public routes
router.post("/", submitContactForm);

// Admin routes (protected)
router.get("/admin/all", protectAdmin, getAllContactMessages);
router.get("/admin/stats", protectAdmin, getContactStats);
router.get("/admin/:id", protectAdmin, getContactMessageById);
router.put("/admin/:id/status", protectAdmin, updateMessageStatus);
router.delete("/admin/:id", protectAdmin, deleteContactMessage);
router.put("/admin/bulk-update", protectAdmin, bulkUpdateMessages);

module.exports = router;