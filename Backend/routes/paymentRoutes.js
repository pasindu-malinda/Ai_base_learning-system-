// const express = require("express");
// const {
//   requestPayment,
//   getPaymentHistory,
// } = require("../controllers/paymentController");
// const { protectInstructor } = require("../middleware/auth");

// const router = express.Router();

// // All routes require instructor authentication
// router.use(protectInstructor);

// router.post("/request", requestPayment);
// router.get("/history", getPaymentHistory);

// module.exports = router;

const express = require("express");
const {
  createPaymentRequest,
  getInstructorPaymentRequests,
} = require("../controllers/paymentController");
const { protectInstructor } = require("../middleware/auth");

const router = express.Router();

// All routes require instructor authentication
router.use(protectInstructor);

// Define routes - make sure function names match exactly
router.post("/request", createPaymentRequest);
router.get("/my-requests", getInstructorPaymentRequests);

module.exports = router;