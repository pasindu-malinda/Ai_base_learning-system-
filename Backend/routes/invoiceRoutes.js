const express = require("express");
const {
  createInvoice,
  getAllInvoices,
  getInstructorInvoices,
  updateInvoice,
  sendInvoice,
  submitBankDetails,
  getBankDetails,
  markInvoiceAsPaid,
  getPendingPaymentRequests,
  confirmPayment,
} = require("../controllers/invoiceController");
const { protectAdmin, protectInstructor } = require("../middleware/auth");

const router = express.Router();

// Admin routes
router.post("/admin/create", protectAdmin, createInvoice);
router.get("/admin/all", protectAdmin, getAllInvoices);
router.put("/admin/update/:id", protectAdmin, updateInvoice);
router.put("/admin/send/:id", protectAdmin, sendInvoice);
router.get("/admin/pending-payments", protectAdmin, getPendingPaymentRequests);
router.put("/admin/confirm-payment/:id", protectAdmin, confirmPayment);

// Instructor routes
router.get("/instructor/my-invoices", protectInstructor, getInstructorInvoices);
router.post("/instructor/bank-details", protectInstructor, submitBankDetails);
router.get("/instructor/bank-details", protectInstructor, getBankDetails);
router.put("/instructor/mark-paid/:id", protectInstructor, markInvoiceAsPaid);

module.exports = router;