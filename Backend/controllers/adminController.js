


// const Admin = require("../models/Admin");
// const Course = require("../models/Course");
// const Instructor = require("../models/Instructor");
// const Student = require("../models/Student");
// const PaymentRequest = require("../models/PaymentRequest");
// const jwt = require("jsonwebtoken");

// // Generate JWT Token
// const generateToken = (id) => {
//   return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
// };

// // Register Admin
// exports.registerAdmin = async (req, res) => {
//   try {
//     const { name, email, password } = req.body;
//     const adminExists = await Admin.findOne({ email });
//     if (adminExists) {
//       return res.status(400).json({ success: false, message: "Admin already exists" });
//     }
//     const admin = await Admin.create({ name, email, password });
//     res.status(201).json({
//       success: true,
//       token: generateToken(admin._id),
//       admin: { id: admin._id, name: admin.name, email: admin.email, role: admin.role },
//     });
//   } catch (error) {
//     console.error("Register admin error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // Login Admin
// exports.loginAdmin = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const admin = await Admin.findOne({ email }).select("+password");
//     if (!admin) {
//       return res.status(401).json({ success: false, message: "Invalid credentials" });
//     }
//     const isMatch = await admin.matchPassword(password);
//     if (!isMatch) {
//       return res.status(401).json({ success: false, message: "Invalid credentials" });
//     }
//     res.json({
//       success: true,
//       token: generateToken(admin._id),
//       admin: { id: admin._id, name: admin.name, email: admin.email, role: admin.role },
//     });
//   } catch (error) {
//     console.error("Login admin error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // Get pending courses
// exports.getPendingCourses = async (req, res) => {
//   try {
//     const courses = await Course.find({ status: "pending" })
//       .populate("instructorId", "name email expertise")
//       .sort({ createdAt: -1 });
//     res.json({ success: true, courses });
//   } catch (error) {
//     console.error("Get pending courses error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // Get approved courses
// exports.getApprovedCourses = async (req, res) => {
//   try {
//     const courses = await Course.find({ status: "approved" })
//       .populate("instructorId", "name email")
//       .sort({ createdAt: -1 });
//     res.json({ success: true, courses });
//   } catch (error) {
//     console.error("Get approved courses error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // Get single course details
// exports.getCourseDetails = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const course = await Course.findById(id).populate("instructorId", "name email expertise");
//     if (!course) {
//       return res.status(404).json({ success: false, message: "Course not found" });
//     }
//     res.json({ success: true, course });
//   } catch (error) {
//     console.error("Get course details error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // Approve course
// exports.approveCourse = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const course = await Course.findById(id);
//     if (!course) {
//       return res.status(404).json({ success: false, message: "Course not found" });
//     }
//     course.status = "approved";
//     course.approvedAt = new Date();
//     course.approvedBy = req.user.id;
//     await course.save();
//     res.json({ success: true, message: "Course approved successfully", course });
//   } catch (error) {
//     console.error("Approve course error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // Reject course
// exports.rejectCourse = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { reason } = req.body;
//     const course = await Course.findById(id);
//     if (!course) {
//       return res.status(404).json({ success: false, message: "Course not found" });
//     }
//     course.status = "rejected";
//     course.rejectionReason = reason;
//     await course.save();
//     res.json({ success: true, message: "Course rejected successfully", course });
//   } catch (error) {
//     console.error("Reject course error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // Get all instructors
// exports.getInstructors = async (req, res) => {
//   try {
//     const instructors = await Instructor.find().populate("courses", "title status").sort({ createdAt: -1 });
//     res.json({ success: true, instructors });
//   } catch (error) {
//     console.error("Get instructors error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // Get all students
// exports.getStudents = async (req, res) => {
//   try {
//     const students = await Student.find().sort({ createdAt: -1 });
//     res.json({ success: true, students });
//   } catch (error) {
//     console.error("Get students error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // Get dashboard stats
// exports.getStats = async (req, res) => {
//   try {
//     const totalCourses = await Course.countDocuments();
//     const totalInstructors = await Instructor.countDocuments();
//     const totalStudents = await Student.countDocuments();
//     const pendingApprovals = await Course.countDocuments({ status: "pending" });
//     const publishedCourses = await Course.find({ status: "published" });
//     const totalRevenue = publishedCourses.reduce((sum, course) => sum + (course.studentPrice || 0), 0);
    
//     res.json({
//       success: true,
//       stats: {
//         totalCourses,
//         totalInstructors,
//         totalStudents,
//         totalRevenue,
//         pendingApprovals,
//       },
//     });
//   } catch (error) {
//     console.error("Get stats error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // Get payment requests
// exports.getPaymentRequests = async (req, res) => {
//   try {
//     const requests = await PaymentRequest.find()
//       .populate("instructorId", "name email")
//       .populate("courses.courseId", "title price")
//       .sort({ createdAt: -1 });
//     res.json({ success: true, requests });
//   } catch (error) {
//     console.error("Get payment requests error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // Get single payment request details
// exports.getPaymentRequestDetails = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const request = await PaymentRequest.findById(id)
//       .populate("instructorId", "name email expertise")
//       .populate("courses.courseId", "title price type");
//     if (!request) {
//       return res.status(404).json({ success: false, message: "Payment request not found" });
//     }
//     res.json({ success: true, request });
//   } catch (error) {
//     console.error("Get payment request details error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // Update payment request status
// exports.updatePaymentRequestStatus = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { status, notes } = req.body;
//     const request = await PaymentRequest.findById(id);
//     if (!request) {
//       return res.status(404).json({ success: false, message: "Payment request not found" });
//     }
//     request.status = status;
//     if (notes) request.notes = notes;
//     if (status === "completed" || status === "processing") {
//       request.processedDate = new Date();
//     }
//     await request.save();
//     res.json({ success: true, message: `Payment request ${status}`, request });
//   } catch (error) {
//     console.error("Update payment request error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // Get approved courses ready for publishing
// exports.getApprovedCoursesForPublishing = async (req, res) => {
//   try {
//     const courses = await Course.find({
//       status: "approved",
//       isPublishedToStudents: false
//     }).populate("instructorId", "name email");
//     res.json({ success: true, courses });
//   } catch (error) {
//     console.error("Get ready to publish courses error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // Publish course to student dashboard
// exports.publishCourseToStudents = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { studentPrice } = req.body;
    
//     const course = await Course.findById(id);
//     if (!course) {
//       return res.status(404).json({ success: false, message: "Course not found" });
//     }
    
//     course.studentPrice = studentPrice;
//     course.isPublishedToStudents = true;
//     course.publishedAt = new Date();
//     course.status = "published";
//     await course.save();
    
//     res.json({ success: true, message: "Course published to students successfully", course });
//   } catch (error) {
//     console.error("Publish course error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // Debug function to check published courses
// exports.checkPublishedCourses = async (req, res) => {
//   try {
//     const allCourses = await Course.find({});
//     const publishedCourses = await Course.find({ isPublishedToStudents: true });
//     const approvedCourses = await Course.find({ status: "approved" });
    
//     res.json({
//       success: true,
//       totalCourses: allCourses.length,
//       publishedCount: publishedCourses.length,
//       publishedCourses: publishedCourses.map(c => ({
//         id: c._id,
//         title: c.title,
//         status: c.status,
//         isPublishedToStudents: c.isPublishedToStudents,
//         studentPrice: c.studentPrice
//       })),
//       approvedCourses: approvedCourses.map(c => ({
//         id: c._id,
//         title: c.title,
//         status: c.status,
//         isPublishedToStudents: c.isPublishedToStudents
//       }))
//     });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };











// // Add this function to adminController.js

// // Get single instructor with full details (for admin view)
// exports.getInstructorById = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const instructor = await Instructor.findById(id)
//       .select('-password')
//       .populate('courses', 'title status instructorPrice price type');
    
//     if (!instructor) {
//       return res.status(404).json({
//         success: false,
//         message: "Instructor not found"
//       });
//     }
    
//     res.json({
//       success: true,
//       instructor
//     });
//   } catch (error) {
//     console.error("Get instructor by id error:", error);
//     res.status(500).json({
//       success: false,
//       message: error.message
//     });
//   }
// };


const Admin = require("../models/Admin");
const Course = require("../models/Course");
const Instructor = require("../models/Instructor");
const Student = require("../models/Student");
const PaymentRequest = require("../models/PaymentRequest");
const jwt = require("jsonwebtoken");

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

// Register Admin
exports.registerAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const adminExists = await Admin.findOne({ email });
    if (adminExists) {
      return res.status(400).json({ success: false, message: "Admin already exists" });
    }
    const admin = await Admin.create({ name, email, password });
    res.status(201).json({
      success: true,
      token: generateToken(admin._id),
      admin: { id: admin._id, name: admin.name, email: admin.email, role: admin.role },
    });
  } catch (error) {
    console.error("Register admin error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Login Admin
exports.loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email }).select("+password");
    if (!admin) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }
    const isMatch = await admin.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }
    res.json({
      success: true,
      token: generateToken(admin._id),
      admin: { id: admin._id, name: admin.name, email: admin.email, role: admin.role },
    });
  } catch (error) {
    console.error("Login admin error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get pending courses
exports.getPendingCourses = async (req, res) => {
  try {
    const courses = await Course.find({ status: "pending" })
      .populate("instructorId", "name email expertise")
      .sort({ createdAt: -1 });
    res.json({ success: true, courses });
  } catch (error) {
    console.error("Get pending courses error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get approved courses
exports.getApprovedCourses = async (req, res) => {
  try {
    const courses = await Course.find({ status: "approved" })
      .populate("instructorId", "name email")
      .sort({ createdAt: -1 });
    res.json({ success: true, courses });
  } catch (error) {
    console.error("Get approved courses error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single course details
exports.getCourseDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const course = await Course.findById(id).populate("instructorId", "name email expertise");
    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }
    res.json({ success: true, course });
  } catch (error) {
    console.error("Get course details error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Approve course
exports.approveCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const course = await Course.findById(id);
    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }
    course.status = "approved";
    course.approvedAt = new Date();
    course.approvedBy = req.user.id;
    await course.save();
    res.json({ success: true, message: "Course approved successfully", course });
  } catch (error) {
    console.error("Approve course error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Reject course
exports.rejectCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;
    const course = await Course.findById(id);
    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }
    course.status = "rejected";
    course.rejectionReason = reason;
    await course.save();
    res.json({ success: true, message: "Course rejected successfully", course });
  } catch (error) {
    console.error("Reject course error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all instructors
exports.getInstructors = async (req, res) => {
  try {
    const instructors = await Instructor.find()
      .populate("courses", "title status instructorPrice price type")
      .sort({ createdAt: -1 });
    res.json({ success: true, instructors });
  } catch (error) {
    console.error("Get instructors error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single instructor with full details (for admin view)
exports.getInstructorById = async (req, res) => {
  try {
    const { id } = req.params;
    const instructor = await Instructor.findById(id)
      .select('-password')
      .populate('courses', 'title status instructorPrice price studentPrice type description');
    
    if (!instructor) {
      return res.status(404).json({
        success: false,
        message: "Instructor not found"
      });
    }
    
    res.json({
      success: true,
      instructor
    });
  } catch (error) {
    console.error("Get instructor by id error:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get all students
exports.getStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json({ success: true, students });
  } catch (error) {
    console.error("Get students error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get dashboard stats
exports.getStats = async (req, res) => {
  try {
    const totalCourses = await Course.countDocuments();
    const totalInstructors = await Instructor.countDocuments();
    const totalStudents = await Student.countDocuments();
    const pendingApprovals = await Course.countDocuments({ status: "pending" });
    const publishedCourses = await Course.find({ status: "published" });
    const totalRevenue = publishedCourses.reduce((sum, course) => sum + (course.studentPrice || 0), 0);
    
    res.json({
      success: true,
      stats: {
        totalCourses,
        totalInstructors,
        totalStudents,
        totalRevenue,
        pendingApprovals,
      },
    });
  } catch (error) {
    console.error("Get stats error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get payment requests
exports.getPaymentRequests = async (req, res) => {
  try {
    const requests = await PaymentRequest.find()
      .populate("instructorId", "name email")
      .populate("courses.courseId", "title price")
      .sort({ createdAt: -1 });
    res.json({ success: true, requests });
  } catch (error) {
    console.error("Get payment requests error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single payment request details
exports.getPaymentRequestDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const request = await PaymentRequest.findById(id)
      .populate("instructorId", "name email expertise")
      .populate("courses.courseId", "title price type");
    if (!request) {
      return res.status(404).json({ success: false, message: "Payment request not found" });
    }
    res.json({ success: true, request });
  } catch (error) {
    console.error("Get payment request details error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update payment request status
exports.updatePaymentRequestStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;
    const request = await PaymentRequest.findById(id);
    if (!request) {
      return res.status(404).json({ success: false, message: "Payment request not found" });
    }
    request.status = status;
    if (notes) request.notes = notes;
    if (status === "completed" || status === "processing") {
      request.processedDate = new Date();
    }
    await request.save();
    res.json({ success: true, message: `Payment request ${status}`, request });
  } catch (error) {
    console.error("Update payment request error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get approved courses ready for publishing
exports.getApprovedCoursesForPublishing = async (req, res) => {
  try {
    const courses = await Course.find({
      status: "approved",
      isPublishedToStudents: false
    }).populate("instructorId", "name email");
    res.json({ success: true, courses });
  } catch (error) {
    console.error("Get ready to publish courses error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Publish course to student dashboard
exports.publishCourseToStudents = async (req, res) => {
  try {
    const { id } = req.params;
    const { studentPrice } = req.body;
    
    const course = await Course.findById(id);
    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }
    
    course.studentPrice = studentPrice;
    course.isPublishedToStudents = true;
    course.publishedAt = new Date();
    course.status = "published";
    await course.save();
    
    res.json({ success: true, message: "Course published to students successfully", course });
  } catch (error) {
    console.error("Publish course error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Debug function to check published courses
exports.checkPublishedCourses = async (req, res) => {
  try {
    const allCourses = await Course.find({});
    const publishedCourses = await Course.find({ isPublishedToStudents: true });
    const approvedCourses = await Course.find({ status: "approved" });
    
    res.json({
      success: true,
      totalCourses: allCourses.length,
      publishedCount: publishedCourses.length,
      publishedCourses: publishedCourses.map(c => ({
        id: c._id,
        title: c.title,
        status: c.status,
        isPublishedToStudents: c.isPublishedToStudents,
        studentPrice: c.studentPrice
      })),
      approvedCourses: approvedCourses.map(c => ({
        id: c._id,
        title: c.title,
        status: c.status,
        isPublishedToStudents: c.isPublishedToStudents
      }))
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

