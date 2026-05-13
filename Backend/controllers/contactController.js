const Contact = require("../models/Contact");

// @desc    Submit contact form
// @route   POST /api/contact
// @access  Public
exports.submitContactForm = async (req, res) => {
  try {
    const { name, email, category, message } = req.body;

    // Validation
    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide your name",
      });
    }

    if (!email || !email.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide your email",
      });
    }

    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address",
      });
    }

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide your message",
      });
    }

    if (message.length < 10) {
      return res.status(400).json({
        success: false,
        message: "Message must be at least 10 characters long",
      });
    }

    // Get IP address and user agent
    const ipAddress = req.ip || req.connection.remoteAddress || req.socket.remoteAddress || "";
    const userAgent = req.headers["user-agent"] || "";

    // Create contact entry
    const contact = await Contact.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      category: category || "student",
      message: message.trim(),
      ipAddress,
      userAgent,
      status: "pending",
    });

    // Here you can also send an email notification to admin
    // await sendEmailNotification(contact);

    res.status(201).json({
      success: true,
      message: "Thank you for contacting us! We'll get back to you soon.",
      data: {
        id: contact._id,
        name: contact.name,
        email: contact.email,
        category: contact.category,
        createdAt: contact.createdAt,
      },
    });
  } catch (error) {
    console.error("Contact form error:", error);
    
    // Handle duplicate or validation errors
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(", "),
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to send message. Please try again later.",
    });
  }
};

// @desc    Get all contact messages (Admin only)
// @route   GET /api/contact/admin/all
// @access  Private/Admin
exports.getAllContactMessages = async (req, res) => {
  try {
    const { status, page = 1, limit = 20, search } = req.query;
    
    let query = {};
    
    // Filter by status
    if (status && status !== "all") {
      query.status = status;
    }
    
    // Search functionality
    if (search) {
      query.$text = { $search: search };
    }
    
    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const messages = await Contact.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));
    
    const total = await Contact.countDocuments(query);
    
    // Get statistics
    const stats = {
      total: await Contact.countDocuments(),
      pending: await Contact.countDocuments({ status: "pending" }),
      read: await Contact.countDocuments({ status: "read" }),
      replied: await Contact.countDocuments({ status: "replied" }),
      archived: await Contact.countDocuments({ status: "archived" }),
    };
    
    res.json({
      success: true,
      messages,
      stats,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalItems: total,
        itemsPerPage: parseInt(limit),
      },
    });
  } catch (error) {
    console.error("Get contact messages error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch messages",
    });
  }
};

// @desc    Get single contact message (Admin only)
// @route   GET /api/contact/admin/:id
// @access  Private/Admin
exports.getContactMessageById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const message = await Contact.findById(id);
    
    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }
    
    // Mark as read if not already
    if (message.status === "pending") {
      message.status = "read";
      message.readAt = new Date();
      await message.save();
    }
    
    res.json({
      success: true,
      message,
    });
  } catch (error) {
    console.error("Get contact message error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch message",
    });
  }
};

// @desc    Update message status (Admin only)
// @route   PUT /api/contact/admin/:id/status
// @access  Private/Admin
exports.updateMessageStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, adminNotes } = req.body;
    
    const validStatuses = ["pending", "read", "replied", "archived"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
      });
    }
    
    const message = await Contact.findById(id);
    
    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }
    
    message.status = status;
    
    if (adminNotes) {
      message.adminNotes = adminNotes;
    }
    
    if (status === "replied") {
      message.repliedAt = new Date();
    }
    
    if (status === "read" && message.status === "pending") {
      message.readAt = new Date();
    }
    
    await message.save();
    
    res.json({
      success: true,
      message: "Message status updated",
      data: message,
    });
  } catch (error) {
    console.error("Update message status error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update message status",
    });
  }
};

// @desc    Delete contact message (Admin only)
// @route   DELETE /api/contact/admin/:id
// @access  Private/Admin
exports.deleteContactMessage = async (req, res) => {
  try {
    const { id } = req.params;
    
    const message = await Contact.findByIdAndDelete(id);
    
    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }
    
    res.json({
      success: true,
      message: "Message deleted successfully",
    });
  } catch (error) {
    console.error("Delete contact message error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete message",
    });
  }
};

// @desc    Get contact stats (Admin only)
// @route   GET /api/contact/admin/stats
// @access  Private/Admin
exports.getContactStats = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const lastWeek = new Date();
    lastWeek.setDate(lastWeek.getDate() - 7);
    
    const lastMonth = new Date();
    lastMonth.setMonth(lastMonth.getMonth() - 1);
    
    const stats = {
      total: await Contact.countDocuments(),
      pending: await Contact.countDocuments({ status: "pending" }),
      read: await Contact.countDocuments({ status: "read" }),
      replied: await Contact.countDocuments({ status: "replied" }),
      archived: await Contact.countDocuments({ status: "archived" }),
      today: await Contact.countDocuments({ createdAt: { $gte: today } }),
      lastWeek: await Contact.countDocuments({ createdAt: { $gte: lastWeek } }),
      lastMonth: await Contact.countDocuments({ createdAt: { $gte: lastMonth } }),
    };
    
    // Get recent messages
    const recentMessages = await Contact.find()
      .sort({ createdAt: -1 })
      .limit(5);
    
    res.json({
      success: true,
      stats,
      recentMessages,
    });
  } catch (error) {
    console.error("Get contact stats error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch statistics",
    });
  }
};

// @desc    Bulk update messages status (Admin only)
// @route   PUT /api/contact/admin/bulk-update
// @access  Private/Admin
exports.bulkUpdateMessages = async (req, res) => {
  try {
    const { messageIds, status } = req.body;
    
    if (!messageIds || !Array.isArray(messageIds) || messageIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide message IDs",
      });
    }
    
    const validStatuses = ["pending", "read", "replied", "archived"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
      });
    }
    
    const result = await Contact.updateMany(
      { _id: { $in: messageIds } },
      { 
        $set: { 
          status,
          ...(status === "replied" && { repliedAt: new Date() }),
          ...(status === "read" && { readAt: new Date() }),
        },
      }
    );
    
    res.json({
      success: true,
      message: `${result.modifiedCount} messages updated`,
      updatedCount: result.modifiedCount,
    });
  } catch (error) {
    console.error("Bulk update error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update messages",
    });
  }
};