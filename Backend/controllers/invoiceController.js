const Invoice = require("../models/Invoice");
const Course = require("../models/Course");
const InstructorBank = require("../models/InstructorBank");

// Generate invoice number
const generateInvoiceNumber = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `INV-${year}${month}-${random}`;
};

// Create invoice (Admin)
exports.createInvoice = async (req, res) => {
  try {
    const adminId = req.user.id;
    const { courseId, amount, month, year, notes } = req.body;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    const invoiceNumber = generateInvoiceNumber();
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 30); // 30 days due

    const invoice = await Invoice.create({
      invoiceNumber,
      courseId,
      instructorId: course.instructorId,
      adminId,
      amount,
      month,
      year,
      notes: notes || "",
      issueDate: new Date(),
      dueDate,
      status: "draft",
    });

    res.status(201).json({
      success: true,
      message: "Invoice created successfully",
      invoice,
    });
  } catch (error) {
    console.error("Create invoice error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all invoices (Admin)
exports.getAllInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find()
      .populate("courseId", "title type")
      .populate("instructorId", "name email")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      invoices,
    });
  } catch (error) {
    console.error("Get invoices error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get instructor invoices
exports.getInstructorInvoices = async (req, res) => {
  try {
    const instructorId = req.user.id;

    const invoices = await Invoice.find({ instructorId })
      .populate("courseId", "title type price")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      invoices,
    });
  } catch (error) {
    console.error("Get instructor invoices error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update invoice (Admin)
exports.updateInvoice = async (req, res) => {
  try {
    const { id } = req.params;
    const { amount, notes, status } = req.body;

    const invoice = await Invoice.findById(id);
    if (!invoice) {
      return res.status(404).json({
        success: false,
        message: "Invoice not found",
      });
    }

    if (amount) invoice.amount = amount;
    if (notes) invoice.notes = notes;
    if (status) invoice.status = status;

    await invoice.save();

    res.json({
      success: true,
      message: "Invoice updated successfully",
      invoice,
    });
  } catch (error) {
    console.error("Update invoice error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Send invoice to instructor
exports.sendInvoice = async (req, res) => {
  try {
    const { id } = req.params;

    const invoice = await Invoice.findById(id)
      .populate("instructorId", "name email")
      .populate("courseId", "title");

    if (!invoice) {
      return res.status(404).json({
        success: false,
        message: "Invoice not found",
      });
    }

    invoice.status = "sent";
    await invoice.save();

    res.json({
      success: true,
      message: "Invoice sent to instructor successfully",
      invoice,
    });
  } catch (error) {
    console.error("Send invoice error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Submit bank details (Instructor)
exports.submitBankDetails = async (req, res) => {
  try {
    const instructorId = req.user.id;
    const { bankName, accountName, accountNumber, branch } = req.body;

    let bankDetails = await InstructorBank.findOne({ instructorId });

    if (bankDetails) {
      bankDetails.bankName = bankName;
      bankDetails.accountName = accountName;
      bankDetails.accountNumber = accountNumber;
      bankDetails.branch = branch;
      await bankDetails.save();
    } else {
      bankDetails = await InstructorBank.create({
        instructorId,
        bankName,
        accountName,
        accountNumber,
        branch,
      });
    }

    res.json({
      success: true,
      message: "Bank details submitted successfully",
      bankDetails,
    });
  } catch (error) {
    console.error("Submit bank details error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get bank details (Instructor)
exports.getBankDetails = async (req, res) => {
  try {
    const instructorId = req.user.id;

    const bankDetails = await InstructorBank.findOne({ instructorId });

    res.json({
      success: true,
      bankDetails: bankDetails || null,
    });
  } catch (error) {
    console.error("Get bank details error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Mark invoice as paid (Instructor after bank submission)
exports.markInvoiceAsPaid = async (req, res) => {
  try {
    const { id } = req.params;
    const instructorId = req.user.id;

    const invoice = await Invoice.findOne({ _id: id, instructorId });
    if (!invoice) {
      return res.status(404).json({
        success: false,
        message: "Invoice not found",
      });
    }

    const bankDetails = await InstructorBank.findOne({ instructorId });
    if (!bankDetails) {
      return res.status(400).json({
        success: false,
        message: "Please submit your bank details first",
      });
    }

    invoice.status = "paid";
    invoice.paidDate = new Date();
    invoice.bankDetails = bankDetails;
    await invoice.save();

    res.json({
      success: true,
      message: "Invoice marked as paid. Admin will verify and process payment.",
      invoice,
    });
  } catch (error) {
    console.error("Mark invoice paid error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get pending payment requests for admin
exports.getPendingPaymentRequests = async (req, res) => {
  try {
    const invoices = await Invoice.find({ status: "paid" })
      .populate("courseId", "title type")
      .populate("instructorId", "name email")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      invoices,
    });
  } catch (error) {
    console.error("Get pending payments error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Confirm payment (Admin)
exports.confirmPayment = async (req, res) => {
  try {
    const { id } = req.params;

    const invoice = await Invoice.findById(id);
    if (!invoice) {
      return res.status(404).json({
        success: false,
        message: "Invoice not found",
      });
    }

    invoice.status = "completed";
    await invoice.save();

    res.json({
      success: true,
      message: "Payment confirmed successfully",
      invoice,
    });
  } catch (error) {
    console.error("Confirm payment error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};