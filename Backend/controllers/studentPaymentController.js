const StudentPayment = require("../models/StudentPayment");
const AdminBankDetails = require("../models/AdminBankDetails");
const Course = require("../models/Course");
const Student = require("../models/Student");
const Payment = require("../models/Payment");
const path = require("path");
const fs = require("fs");

// ==================== STUDENT FUNCTIONS ====================

// Get admin bank details for payment
exports.getAdminBankDetails = async (req, res) => {
  try {
    const bankDetails = await AdminBankDetails.find({ isActive: true });
    res.json({
      success: true,
      bankDetails,
    });
  } catch (error) {
    console.error("Get admin bank details error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Initiate payment (create payment request)
exports.initiateStudentPayment = async (req, res) => {
  try {
    const studentId = req.user.id;
    const { courseId, amount, bankName, accountNumber, accountName, transactionId } = req.body;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }

    if (!course.isPublishedToStudents) {
      return res.status(400).json({ success: false, message: "Course is not available" });
    }

    // Check if already enrolled
    const student = await Student.findById(studentId);
    if (student.enrolledCourses.includes(courseId)) {
      return res.status(400).json({ success: false, message: "Already enrolled in this course" });
    }

    // Check if payment already pending
    const existingPayment = await StudentPayment.findOne({
      studentId,
      courseId,
      status: { $in: ["pending", "approved"] }
    });

    if (existingPayment) {
      return res.status(400).json({ 
        success: false, 
        message: "You already have a pending payment request for this course" 
      });
    }

    const paymentRequest = await StudentPayment.create({
      studentId,
      courseId,
      amount: amount || course.studentPrice || course.price || 0,
      paymentMethod: "bank_transfer",
      bankName,
      accountNumber,
      accountName,
      transactionId: transactionId || "",
      status: "pending",
    });

    res.json({
      success: true,
      message: "Payment request submitted successfully. Please wait for admin approval.",
      paymentRequest,
    });
  } catch (error) {
    console.error("Initiate student payment error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Upload payment screenshot
exports.uploadPaymentScreenshot = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    const { paymentId } = req.params;
    const fileUrl = `/uploads/payments/${req.file.filename}`;

    const payment = await StudentPayment.findById(paymentId);
    if (!payment) {
      return res.status(404).json({ success: false, message: "Payment request not found" });
    }

    // Delete old screenshot if exists
    if (payment.screenshotUrl) {
      const oldPath = path.join(__dirname, "..", payment.screenshotUrl);
      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
      }
    }

    payment.screenshotUrl = fileUrl;
    await payment.save();

    res.json({
      success: true,
      message: "Screenshot uploaded successfully",
      screenshotUrl: fileUrl,
    });
  } catch (error) {
    console.error("Upload payment screenshot error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get student's payment requests
exports.getMyPaymentRequests = async (req, res) => {
  try {
    const studentId = req.user.id;
    
    const payments = await StudentPayment.find({ studentId })
      .populate("courseId", "title type price coverPhoto")
      .sort({ createdAt: -1 });

    const stats = {
      totalRequests: payments.length,
      pendingRequests: payments.filter(p => p.status === "pending").length,
      approvedRequests: payments.filter(p => p.status === "approved").length,
      completedRequests: payments.filter(p => p.status === "completed").length,
      rejectedRequests: payments.filter(p => p.status === "rejected").length,
      totalAmount: payments.reduce((sum, p) => sum + p.amount, 0),
    };

    res.json({
      success: true,
      payments,
      stats,
    });
  } catch (error) {
    console.error("Get my payment requests error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ==================== ADMIN FUNCTIONS ====================

// Get all payment requests (admin)
// Get all payment requests (admin) - FIXED with proper population
// Get all payment requests (admin) - FIXED with proper population
exports.getAllPaymentRequests = async (req, res) => {
  try {
    const payments = await StudentPayment.find()
      .populate({
        path: "studentId",
        select: "name email profileImage"
      })
      .populate({
        path: "courseId",
        populate: {
          path: "instructorId",
          select: "name email expertise"
        }
      })
      .sort({ createdAt: -1 });

    const stats = {
      total: payments.length,
      pending: payments.filter(p => p.status === "pending").length,
      approved: payments.filter(p => p.status === "approved").length,
      completed: payments.filter(p => p.status === "completed").length,
      rejected: payments.filter(p => p.status === "rejected").length,
      totalAmount: payments.reduce((sum, p) => sum + p.amount, 0),
      pendingAmount: payments.filter(p => p.status === "pending").reduce((sum, p) => sum + p.amount, 0),
    };

    res.json({
      success: true,
      payments,
      stats,
    });
  } catch (error) {
    console.error("Get all payment requests error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
// Get single payment request details (admin)
exports.getPaymentRequestDetails = async (req, res) => {
  try {
    const { id } = req.params;
    
    const payment = await StudentPayment.findById(id)
      .populate("studentId", "name email profileImage educationStatus major")
      .populate("courseId", "title type price coverPhoto instructorId benefits whatStudentsAchieve");

    if (!payment) {
      return res.status(404).json({ success: false, message: "Payment request not found" });
    }

    res.json({
      success: true,
      payment,
    });
  } catch (error) {
    console.error("Get payment request details error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Approve payment request (admin)
exports.approvePayment = async (req, res) => {
  try {
    const { id } = req.params;
    const { adminNotes } = req.body;

    const payment = await StudentPayment.findById(id);
    if (!payment) {
      return res.status(404).json({ success: false, message: "Payment request not found" });
    }

    payment.status = "approved";
    payment.adminNotes = adminNotes || payment.adminNotes;
    payment.approvedAt = new Date();
    payment.approvedBy = req.user.id;
    await payment.save();

    // Enroll student in course
    const student = await Student.findById(payment.studentId);
    if (!student.enrolledCourses.includes(payment.courseId)) {
      student.enrolledCourses.push(payment.courseId);
      await student.save();
    }

    const course = await Course.findById(payment.courseId);
    if (course && !course.enrolledStudents.includes(payment.studentId)) {
      course.enrolledStudents.push(payment.studentId);
      await course.save();
    }

    // Create payment record
    await Payment.create({
      studentId: payment.studentId,
      courseId: payment.courseId,
      instructorId: course.instructorId,
      amount: payment.amount,
      adminCommission: payment.amount * 0.3,
      instructorEarning: payment.amount * 0.7,
      status: "completed",
      type: "course_purchase",
      completedAt: new Date(),
    });

    res.json({
      success: true,
      message: "Payment approved and student enrolled successfully",
      payment,
    });
  } catch (error) {
    console.error("Approve payment error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Reject payment request (admin)
exports.rejectPayment = async (req, res) => {
  try {
    const { id } = req.params;
    const { adminNotes } = req.body;

    const payment = await StudentPayment.findById(id);
    if (!payment) {
      return res.status(404).json({ success: false, message: "Payment request not found" });
    }

    payment.status = "rejected";
    payment.adminNotes = adminNotes || "Payment rejected";
    await payment.save();

    res.json({
      success: true,
      message: "Payment request rejected",
      payment,
    });
  } catch (error) {
    console.error("Reject payment error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ==================== ADMIN BANK DETAILS FUNCTIONS ====================

// Create admin bank details



// exports.createBankDetails = async (req, res) => {
//   try {
//     const { bankName, accountName, accountNumber, branch, ifscCode, instructions } = req.body;

//     const existing = await AdminBankDetails.findOne({ accountNumber });
//     if (existing) {
//       return res.status(400).json({ success: false, message: "Account number already exists" });
//     }

//     const bankDetails = await AdminBankDetails.create({
//       bankName,
//       accountName,
//       accountNumber,
//       branch,
//       ifscCode,
//       instructions,
//       isActive: true,
//     });

//     res.status(201).json({
//       success: true,
//       message: "Bank details added successfully",
//       bankDetails,
//     });
//   } catch (error) {
//     console.error("Create bank details error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };
// Create admin bank details
exports.createBankDetails = async (req, res) => {
  try {
    const AdminBankDetails = require("../models/AdminBankDetails");
    const { bankName, accountName, accountNumber, branch, ifscCode, instructions } = req.body;

    // Validate required fields
    if (!bankName || !accountName || !accountNumber || !branch) {
      return res.status(400).json({ 
        success: false, 
        message: "Bank name, account name, account number, and branch are required" 
      });
    }

    const existing = await AdminBankDetails.findOne({ accountNumber });
    if (existing) {
      return res.status(400).json({ success: false, message: "Account number already exists" });
    }

    const bankDetails = await AdminBankDetails.create({
      bankName,
      accountName,
      accountNumber,
      branch,
      ifscCode: ifscCode || "",
      instructions: instructions || "",
      isActive: true,
    });

    res.status(201).json({
      success: true,
      message: "Bank details added successfully",
      bankDetails,
    });
  } catch (error) {
    console.error("Create bank details error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};


// Get all admin bank details
// exports.getAllBankDetails = async (req, res) => {
//   try {
//     const bankDetails = await AdminBankDetails.find().sort({ createdAt: -1 });
//     res.json({ success: true, bankDetails });
//   } catch (error) {
//     console.error("Get bank details error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// Get all admin bank details (admin)
exports.getAllBankDetails = async (req, res) => {
  try {
    // Make sure the model is loaded
    const AdminBankDetails = require("../models/AdminBankDetails");
    const bankDetails = await AdminBankDetails.find().sort({ createdAt: -1 });
    console.log("Bank details found:", bankDetails.length);
    res.json({ 
      success: true, 
      bankDetails: bankDetails || [] 
    });
  } catch (error) {
    console.error("Get bank details error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update admin bank details
// exports.updateBankDetails = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { bankName, accountName, accountNumber, branch, ifscCode, instructions, isActive } = req.body;

//     const bankDetails = await AdminBankDetails.findById(id);
//     if (!bankDetails) {
//       return res.status(404).json({ success: false, message: "Bank details not found" });
//     }

//     if (bankName) bankDetails.bankName = bankName;
//     if (accountName) bankDetails.accountName = accountName;
//     if (accountNumber) bankDetails.accountNumber = accountNumber;
//     if (branch) bankDetails.branch = branch;
//     if (ifscCode) bankDetails.ifscCode = ifscCode;
//     if (instructions) bankDetails.instructions = instructions;
//     if (isActive !== undefined) bankDetails.isActive = isActive;

//     await bankDetails.save();

//     res.json({
//       success: true,
//       message: "Bank details updated successfully",
//       bankDetails,
//     });
//   } catch (error) {
//     console.error("Update bank details error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// Update admin bank details
exports.updateBankDetails = async (req, res) => {
  try {
    const AdminBankDetails = require("../models/AdminBankDetails");
    const { id } = req.params;
    const { bankName, accountName, accountNumber, branch, ifscCode, instructions, isActive } = req.body;

    const bankDetails = await AdminBankDetails.findById(id);
    if (!bankDetails) {
      return res.status(404).json({ success: false, message: "Bank details not found" });
    }

    if (bankName) bankDetails.bankName = bankName;
    if (accountName) bankDetails.accountName = accountName;
    if (accountNumber) bankDetails.accountNumber = accountNumber;
    if (branch) bankDetails.branch = branch;
    if (ifscCode !== undefined) bankDetails.ifscCode = ifscCode;
    if (instructions !== undefined) bankDetails.instructions = instructions;
    if (isActive !== undefined) bankDetails.isActive = isActive;

    await bankDetails.save();

    res.json({
      success: true,
      message: "Bank details updated successfully",
      bankDetails,
    });
  } catch (error) {
    console.error("Update bank details error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete admin bank details
exports.deleteBankDetails = async (req, res) => {
  try {
    const { id } = req.params;
    await AdminBankDetails.findByIdAndDelete(id);
    res.json({ success: true, message: "Bank details deleted successfully" });
  } catch (error) {
    console.error("Delete bank details error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};