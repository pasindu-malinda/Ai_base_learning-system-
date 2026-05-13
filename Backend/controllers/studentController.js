



const Student = require("../models/Student");
const Course = require("../models/Course");
const Payment = require("../models/Payment");
const jwt = require("jsonwebtoken");
const path = require("path");
const fs = require("fs");
const StudentProgress = require("../models/StudentProgress");
const mlService = require("../services/mlService"); // Add ML service
const Instructor = require("../models/Instructor"); 

// GENERATE TOKEN
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

// REGISTER STUDENT
exports.registerStudent = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const studentExists = await Student.findOne({ email });
    if (studentExists) {
      return res.status(400).json({ success: false, message: "Student already exists" });
    }
    const student = await Student.create({ name, email, password });
    res.status(201).json({
      success: true,
      token: generateToken(student._id),
      student: { id: student._id, name: student.name, email: student.email, role: student.role }
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// LOGIN STUDENT
exports.loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;
    const student = await Student.findOne({ email }).select("+password");
    if (!student) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }
    const isMatch = await student.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }
    res.json({
      success: true,
      token: generateToken(student._id),
      student: { id: student._id, name: student.name, email: student.email, role: student.role }
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET STUDENT PROFILE
exports.getStudentProfile = async (req, res) => {
  try {
    const student = await Student.findById(req.user.id).populate("enrolledCourses", "title type price pricingType whatStudentsAchieve benefits coverPhoto");
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    res.json({
      success: true,
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        role: student.role,
        profileImage: student.profileImage,
        educationStatus: student.educationStatus,
        major: student.major,
        interestedCourseType: student.interestedCourseType,
        bio: student.bio,
        enrolledCourses: student.enrolledCourses,
        createdAt: student.createdAt,
      },
    });
  } catch (error) {
    console.error("Get profile error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET COMPLETE PROFILE (with all fields)
exports.getCompleteProfile = async (req, res) => {
  try {
    const student = await Student.findById(req.user.id).populate("enrolledCourses", "title type price pricingType whatStudentsAchieve benefits coverPhoto");
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    res.json({
      success: true,
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        role: student.role,
        profileImage: student.profileImage,
        educationStatus: student.educationStatus,
        major: student.major,
        interestedCourseType: student.interestedCourseType,
        bio: student.bio,
        enrolledCourses: student.enrolledCourses,
        createdAt: student.createdAt,
      },
    });
  } catch (error) {
    console.error("Get complete profile error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// UPLOAD PROFILE IMAGE
exports.uploadProfileImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }
    
    const fileUrl = `/uploads/profiles/${req.file.filename}`;
    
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
      profileImage: fileUrl,
    });
  } catch (error) {
    console.error("Upload profile image error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// UPDATE COMPLETE PROFILE
exports.updateCompleteProfile = async (req, res) => {
  try {
    const { name, educationStatus, major, interestedCourseType, bio } = req.body;
    
    const student = await Student.findById(req.user.id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    if (name) student.name = name;
    if (educationStatus !== undefined) student.educationStatus = educationStatus;
    if (major !== undefined) student.major = major;
    if (interestedCourseType !== undefined) student.interestedCourseType = interestedCourseType;
    if (bio !== undefined) student.bio = bio;

    await student.save();

    res.json({
      success: true,
      message: "Profile updated successfully",
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        role: student.role,
        profileImage: student.profileImage,
        educationStatus: student.educationStatus,
        major: student.major,
        interestedCourseType: student.interestedCourseType,
        bio: student.bio,
        enrolledCourses: student.enrolledCourses,
        createdAt: student.createdAt,
      },
    });
  } catch (error) {
    console.error("Update complete profile error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// UPDATE STUDENT PROFILE (legacy - keep for compatibility)
exports.updateProfile = async (req, res) => {
  try {
    const { name } = req.body;
    
    const student = await Student.findById(req.user.id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    if (name) student.name = name;
    await student.save();

    res.json({
      success: true,
      message: "Profile updated successfully",
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        role: student.role,
      },
    });
  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// CHANGE PASSWORD
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ success: false, message: "Please provide current and new password" });
    }

    const student = await Student.findById(req.user.id).select("+password");
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    const isMatch = await student.matchPassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Current password is incorrect" });
    }

    student.password = newPassword;
    await student.save();

    res.json({ success: true, message: "Password updated successfully" });
  } catch (error) {
    console.error("Change password error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET ALL PUBLISHED COURSES
exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find({ 
      isPublishedToStudents: true 
    }).populate("instructorId", "name email");
    
    console.log("Published courses found:", courses.length);
    
    res.json({ success: true, courses });
  } catch (error) {
    console.error("Get all courses error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET COURSE DETAILS
exports.getCourseDetails = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate("instructorId", "name email expertise")
      .populate("enrolledStudents", "name email");
    
    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }
    if (!course.isPublishedToStudents) {
      return res.status(403).json({ success: false, message: "Course not available" });
    }
    res.json({ success: true, course });
  } catch (error) {
    console.error("Get course details error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ENROLL IN FREE COURSE
exports.enrollCourse = async (req, res) => {
  try {
    const studentId = req.user.id;
    const { courseId } = req.body;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }

    if (!course.isPublishedToStudents) {
      return res.status(400).json({ success: false, message: "Course is not available for enrollment" });
    }

    if (course.pricingType === "paid") {
      return res.status(400).json({ success: false, message: "This is a paid course. Please complete payment first." });
    }

    const student = await Student.findById(studentId);
    if (student.enrolledCourses.includes(courseId)) {
      return res.status(400).json({ success: false, message: "Already enrolled in this course" });
    }

    student.enrolledCourses.push(courseId);
    await student.save();

    course.enrolledStudents.push(studentId);
    await course.save();

    await Payment.create({
      studentId,
      courseId,
      instructorId: course.instructorId,
      amount: 0,
      adminCommission: 0,
      instructorEarning: 0,
      status: "completed",
      type: "course_purchase",
      completedAt: new Date(),
    });

    // Create initial progress for the student
    if (course.sections && course.sections.length > 0) {
      const sections = course.sections.map((section, idx) => ({
        sectionId: section._id,
        sectionTitle: section.title,
        isCompleted: false,
        isUnlocked: idx === 0,
        quizAttempts: [],
        lastQuizPassed: false,
        materialsViewed: [],
      }));
      
      await StudentProgress.create({
        studentId,
        courseId,
        sections,
        overallProgress: 0,
        startedAt: new Date(),
      });
    }

    res.json({ success: true, message: "Successfully enrolled in course" });
  } catch (error) {
    console.error("Enroll course error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET MY ENROLLED COURSES
exports.getMyCourses = async (req, res) => {
  try {
    const student = await Student.findById(req.user.id).populate("enrolledCourses", "title type price pricingType whatStudentsAchieve benefits instructorId coverPhoto sections");
    res.json({ success: true, courses: student.enrolledCourses });
  } catch (error) {
    console.error("Get my courses error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// INITIATE PAYMENT
exports.initiatePayment = async (req, res) => {
  try {
    const studentId = req.user.id;
    const { courseId } = req.body;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }

    if (!course.isPublishedToStudents) {
      return res.status(400).json({ success: false, message: "Course is not available yet" });
    }

    if (course.pricingType === "free") {
      return res.status(400).json({ success: false, message: "This is a free course. No payment needed." });
    }

    const student = await Student.findById(studentId);
    if (student.enrolledCourses.includes(courseId)) {
      return res.status(400).json({ success: false, message: "Already enrolled in this course" });
    }

    const coursePrice = course.studentPrice || course.price || 0;
    const adminCommission = coursePrice * 0.3;
    const instructorEarning = coursePrice * 0.7;

    const payment = await Payment.create({
      studentId,
      courseId,
      instructorId: course.instructorId,
      amount: coursePrice,
      adminCommission,
      instructorEarning,
      status: "pending",
      type: "course_purchase",
      paymentDate: new Date(),
    });

    res.json({
      success: true,
      message: "Payment initiated",
      paymentId: payment._id,
      amount: coursePrice,
      courseTitle: course.title,
    });
  } catch (error) {
    console.error("Initiate payment error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// CONFIRM PAYMENT
exports.confirmPayment = async (req, res) => {
  try {
    const { paymentId } = req.body;
    
    const payment = await Payment.findById(paymentId).populate("courseId");
    if (!payment) {
      return res.status(404).json({ success: false, message: "Payment not found" });
    }

    if (payment.status === "completed") {
      return res.status(400).json({ success: false, message: "Payment already completed" });
    }

    payment.status = "completed";
    payment.completedAt = new Date();
    await payment.save();

    const course = await Course.findById(payment.courseId);
    if (course) {
      course.purchases = course.purchases || [];
      course.purchases.push({
        studentId: payment.studentId,
        amount: payment.amount,
        purchasedAt: new Date(),
      });
      await course.save();
    }

    const student = await Student.findById(payment.studentId);
    if (student && !student.enrolledCourses.includes(payment.courseId)) {
      student.enrolledCourses.push(payment.courseId);
      await student.save();

      if (course && !course.enrolledStudents.includes(payment.studentId)) {
        course.enrolledStudents.push(payment.studentId);
        await course.save();
      }
      
      // Create initial progress for the student
      if (course && course.sections && course.sections.length > 0) {
        const sections = course.sections.map((section, idx) => ({
          sectionId: section._id,
          sectionTitle: section.title,
          isCompleted: false,
          isUnlocked: idx === 0,
          quizAttempts: [],
          lastQuizPassed: false,
          materialsViewed: [],
        }));
        
        await StudentProgress.create({
          studentId: payment.studentId,
          courseId: payment.courseId,
          sections,
          overallProgress: 0,
          startedAt: new Date(),
        });
      }
    }

    res.json({ 
      success: true, 
      message: "Payment successful! You are now enrolled.",
      payment,
    });
  } catch (error) {
    console.error("Confirm payment error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET PAYMENT HISTORY
exports.getPaymentHistory = async (req, res) => {
  try {
    const studentId = req.user.id;
    
    const payments = await Payment.find({ 
      studentId, 
      type: "course_purchase",
      status: "completed" 
    })
      .populate("courseId", "title type")
      .sort({ createdAt: -1 });

    const totalSpent = payments.reduce((sum, p) => sum + p.amount, 0);

    res.json({
      success: true,
      payments,
      stats: {
        totalSpent,
        totalCourses: payments.length,
      },
    });
  } catch (error) {
    console.error("Get payment history error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET COURSE MATERIALS
exports.getCourseMaterials = async (req, res) => {
  try {
    const { courseId } = req.params;
    const studentId = req.user.id;
    
    // Check if student is enrolled
    const student = await Student.findById(studentId);
    if (!student.enrolledCourses.includes(courseId)) {
      return res.status(403).json({ 
        success: false, 
        message: "You are not enrolled in this course" 
      });
    }
    
    const course = await Course.findById(courseId).select("materials title coverPhoto sections");
    if (!course) {
      return res.status(404).json({ 
        success: false, 
        message: "Course not found" 
      });
    }
    
    // Return both legacy materials and section materials
    const allMaterials = [...(course.materials || [])];
    if (course.sections) {
      course.sections.forEach(section => {
        if (section.materials) {
          allMaterials.push(...section.materials);
        }
      });
    }
    
    res.json({ 
      success: true, 
      materials: allMaterials,
      courseTitle: course.title,
      coverPhoto: course.coverPhoto,
      sections: course.sections,
    });
  } catch (error) {
    console.error("Get course materials error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ==================== PROGRESS AND QUIZ FUNCTIONS ====================

// GET STUDENT PROGRESS FOR A COURSE
exports.getStudentProgress = async (req, res) => {
  try {
    const { courseId } = req.params;
    const studentId = req.user.id;
    
    let progress = await StudentProgress.findOne({ studentId, courseId });
    
    if (!progress) {
      // Create initial progress
      const course = await Course.findById(courseId);
      if (course && course.sections && course.sections.length > 0) {
        const sections = course.sections.map((section, idx) => ({
          sectionId: section._id,
          sectionTitle: section.title,
          isCompleted: false,
          isUnlocked: idx === 0,
          quizAttempts: [],
          lastQuizPassed: false,
          materialsViewed: [],
        }));
        
        progress = await StudentProgress.create({
          studentId,
          courseId,
          sections,
          overallProgress: 0,
          startedAt: new Date(),
        });
      } else {
        return res.json({ success: true, progress: null });
      }
    }
    
    res.json({ success: true, progress });
  } catch (error) {
    console.error("Get student progress error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// SUBMIT QUIZ AND UPDATE PROGRESS
exports.submitQuiz = async (req, res) => {
  try {
    const { courseId, sectionId, quizId, answers, score, percentage, passed } = req.body;
    const studentId = req.user.id;
    
    let progress = await StudentProgress.findOne({ studentId, courseId });
    
    if (!progress) {
      const course = await Course.findById(courseId);
      const sections = course?.sections.map((section, idx) => ({
        sectionId: section._id,
        sectionTitle: section.title,
        isCompleted: false,
        isUnlocked: idx === 0,
        quizAttempts: [],
        lastQuizPassed: false,
        materialsViewed: [],
      })) || [];
      
      progress = new StudentProgress({ 
        studentId, 
        courseId, 
        sections,
        overallProgress: 0,
        startedAt: new Date(),
      });
    }
    
    // Find or create section progress
    let sectionProgress = progress.sections.find(s => s.sectionId.toString() === sectionId);
    
    if (!sectionProgress) {
      const course = await Course.findById(courseId);
      const section = course?.sections.find(s => s._id.toString() === sectionId);
      sectionProgress = {
        sectionId,
        sectionTitle: section?.title || "",
        isCompleted: false,
        isUnlocked: false,
        quizAttempts: [],
        lastQuizPassed: false,
        materialsViewed: [],
      };
      progress.sections.push(sectionProgress);
      sectionProgress = progress.sections[progress.sections.length - 1];
    }
    
    // Calculate correct answers if needed
    const course = await Course.findById(courseId);
    const quizSection = course?.sections.find(s => s._id.toString() === sectionId);
    const quiz = quizSection?.quiz;
    
    let correctCount = 0;
    const formattedAnswers = Object.entries(answers).map(([qIdx, selectedOption]) => {
      const isCorrect = quiz && quiz.questions[parseInt(qIdx)] && 
        parseInt(selectedOption) === quiz.questions[parseInt(qIdx)].correctAnswer;
      if (isCorrect) correctCount++;
      return {
        questionId: qIdx,
        selectedOption: parseInt(selectedOption),
        isCorrect: isCorrect,
      };
    });
    
    const calculatedPercentage = quiz ? (correctCount / quiz.questions.length) * 100 : percentage;
    const calculatedPassed = quiz ? calculatedPercentage >= (quiz.passingScore || 70) : passed;
    
    // Add quiz attempt
    sectionProgress.quizAttempts.push({
      quizId,
      answers: formattedAnswers,
      score: correctCount,
      percentage: calculatedPercentage,
      passed: calculatedPassed,
      completedAt: new Date(),
    });
    
    sectionProgress.lastQuizPassed = calculatedPassed;
    
    if (calculatedPassed) {
      sectionProgress.isCompleted = true;
      sectionProgress.completedAt = new Date();
      
      // Unlock next section
      if (course && course.sections) {
        const currentIndex = course.sections.findIndex(s => s._id.toString() === sectionId);
        const nextSection = course.sections[currentIndex + 1];
        if (nextSection) {
          let nextProgress = progress.sections.find(s => s.sectionId.toString() === nextSection._id.toString());
          if (nextProgress) {
            nextProgress.isUnlocked = true;
          } else {
            progress.sections.push({
              sectionId: nextSection._id,
              sectionTitle: nextSection.title,
              isCompleted: false,
              isUnlocked: true,
              quizAttempts: [],
              lastQuizPassed: false,
              materialsViewed: [],
            });
          }
        }
      }
    }
    
    // Calculate overall progress
    if (course && course.sections && course.sections.length > 0) {
      const completedSections = progress.sections.filter(s => s.isCompleted === true).length;
      progress.overallProgress = (completedSections / course.sections.length) * 100;
    }
    
    if (progress.overallProgress >= 100) {
      progress.isCompleted = true;
      progress.completedAt = new Date();
    }
    
    progress.lastAccessedAt = new Date();
    await progress.save();
    
    res.json({ 
      success: true, 
      message: "Quiz submitted successfully", 
      progress,
      result: {
        correctCount,
        totalQuestions: quiz?.questions.length || 0,
        percentage: calculatedPercentage,
        passed: calculatedPassed,
        passingScore: quiz?.passingScore || 70,
      }
    });
  } catch (error) {
    console.error("Submit quiz error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ==================== ADMIN FUNCTIONS ====================

// ADMIN: GET ALL STUDENTS WITH DETAILS
exports.getAllStudentsForAdmin = async (req, res) => {
  try {
    const students = await Student.find()
      .populate("enrolledCourses", "title type price coverPhoto")
      .sort({ createdAt: -1 });
    
    const stats = {
      totalStudents: students.length,
      studentsByEducation: {
        "High School": students.filter(s => s.educationStatus === "High School").length,
        "Undergraduate": students.filter(s => s.educationStatus === "Undergraduate").length,
        "Graduate": students.filter(s => s.educationStatus === "Graduate").length,
        "Post Graduate": students.filter(s => s.educationStatus === "Post Graduate").length,
        "Working Professional": students.filter(s => s.educationStatus === "Working Professional").length,
        "Other": students.filter(s => s.educationStatus === "Other").length,
        "Not Specified": students.filter(s => !s.educationStatus || s.educationStatus === "").length,
      },
      studentsByInterest: {
        "Programming": students.filter(s => s.interestedCourseType === "Programming").length,
        "Design": students.filter(s => s.interestedCourseType === "Design").length,
        "Business": students.filter(s => s.interestedCourseType === "Business").length,
        "Marketing": students.filter(s => s.interestedCourseType === "Marketing").length,
        "Photography": students.filter(s => s.interestedCourseType === "Photography").length,
        "Music": students.filter(s => s.interestedCourseType === "Music").length,
        "Language": students.filter(s => s.interestedCourseType === "Language").length,
        "All": students.filter(s => s.interestedCourseType === "All").length,
        "Not Specified": students.filter(s => !s.interestedCourseType || s.interestedCourseType === "").length,
      },
      studentsByMonth: {},
    };
    
    // Group by month for chart
    students.forEach(student => {
      const month = new Date(student.createdAt).toLocaleString('default', { month: 'short' });
      stats.studentsByMonth[month] = (stats.studentsByMonth[month] || 0) + 1;
    });
    
    res.json({
      success: true,
      students,
      stats,
    });
  } catch (error) {
    console.error("Get all students for admin error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ADMIN: GET SINGLE STUDENT DETAILS
exports.getStudentDetailsForAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findById(id)
      .populate("enrolledCourses", "title type price pricingType coverPhoto instructorId");
    
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    
    // Get payment history for this student
    const payments = await Payment.find({ 
      studentId: id, 
      type: "course_purchase",
      status: "completed" 
    }).populate("courseId", "title price");
    
    res.json({
      success: true,
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        profileImage: student.profileImage,
        educationStatus: student.educationStatus,
        major: student.major,
        interestedCourseType: student.interestedCourseType,
        bio: student.bio,
        enrolledCourses: student.enrolledCourses,
        createdAt: student.createdAt,
      },
      payments,
      totalSpent: payments.reduce((sum, p) => sum + p.amount, 0),
    });
  } catch (error) {
    console.error("Get student details for admin error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ==================== AI-POWERED RECOMMENDATION FUNCTIONS ====================

// @desc    AI-Powered Course Search (FIXED - properly passes learning outcomes)
// @route   GET /api/students/ai-search
// @desc    AI-Powered Course Search (FIXED - handles course_id matching correctly)
// @route   GET /api/students/ai-search


// exports.aiSearchCourses = async (req, res) => {
//   try {
//     const { query, limit = 12 } = req.query;
//     const studentId = req.user.id;

//     if (!query || query.trim().length < 2) {
//       return res.status(400).json({
//         success: false,
//         message: "Please enter at least 2 characters for search"
//       });
//     }

//     console.log(`🔍 AI Search: "${query}" for student ${studentId}`);

//     // Get student's enrolled courses to exclude
//     const student = await Student.findById(studentId);
//     const enrolledCourseIds = student.enrolledCourses.map(id => id.toString());

//     // Get AI recommendations from Python service
//     let aiRecommendations = await mlService.getRecommendations(query, studentId, parseInt(limit));
    
//     // Log what we got from Python service
//     console.log(`📡 AI Service returned: ${aiRecommendations?.length || 0} recommendations`);
//     if (aiRecommendations && aiRecommendations.length > 0) {
//       console.log(`   First recommendation:`, JSON.stringify(aiRecommendations[0], null, 2));
//     }
    
//     // If AI service returns results, USE THEM - no fallback unless empty
//     if (aiRecommendations && aiRecommendations.length > 0) {
//       console.log(`✅ Processing ${aiRecommendations.length} AI recommendations...`);
      
//       // Extract course IDs and convert to ObjectId format for MongoDB query
//       const courseIds = [];
//       for (const rec of aiRecommendations) {
//         if (rec.course_id) {
//           // Try to extract the ID - handle both string and ObjectId formats
//           let id = rec.course_id;
//           // If it's already a string, use it directly
//           courseIds.push(id);
//         }
//       }
      
//       console.log(`   Looking up course IDs:`, courseIds);
      
//       // Fetch courses from DB - IMPORTANT: Use find with $or for flexible matching
//       let courses = [];
//       if (courseIds.length > 0) {
//         // Try to find by _id as string
//         courses = await Course.find({
//           _id: { $in: courseIds },
//           isPublishedToStudents: true
//         }).populate('instructorId', 'name email');
        
//         console.log(`   Found ${courses.length} courses in database by direct ID match`);
        
//         // If no courses found, try to search by title (fallback for when IDs don't match)
//         if (courses.length === 0) {
//           console.log(`   No direct matches, trying to match by title...`);
//           // Search by title matching the AI recommendation titles
//           const searchTerms = [];
//           for (const rec of aiRecommendations) {
//             if (rec.title) {
//               searchTerms.push(rec.title);
//             }
//           }
          
//           if (searchTerms.length > 0) {
//             const titleRegex = new RegExp(searchTerms.join('|'), 'i');
//             courses = await Course.find({
//               isPublishedToStudents: true,
//               title: { $regex: titleRegex }
//             }).populate('instructorId', 'name email');
//             console.log(`   Found ${courses.length} courses by title matching`);
//           }
//         }
//       }
      
//       // Combine results: AI recommendations + course data
//       const results = [];
//       for (const rec of aiRecommendations) {
//         // Try to find course by ID first, then by title
//         let course = courses.find(c => c._id.toString() === rec.course_id);
        
//         if (!course && rec.title) {
//           course = courses.find(c => c.title.toLowerCase() === rec.title.toLowerCase());
//         }
        
//         if (course && !enrolledCourseIds.includes(course._id.toString())) {
//           results.push({
//             course: {
//               _id: course._id,
//               title: course.title,
//               type: course.type,
//               benefits: course.benefits,
//               whatStudentsAchieve: course.whatStudentsAchieve,
//               pricingType: course.pricingType,
//               studentPrice: course.studentPrice || course.price,
//               coverPhoto: course.coverPhoto,
//               instructorId: course.instructorId,
//               enrolledStudents: course.enrolledStudents,
//               sections: course.sections,
//               rating: course.rating || 4.5,
//               // Pass learning outcomes from Python service response
//               learning_outcomes: rec.learning_outcomes || [],
//               key_skills: rec.key_skills || []
//             },
//             score: rec.score || rec.relevance_score || 75,
//             reason: rec.reason || "AI recommended based on your search",
//             match_type: rec.match_type || rec.source || "semantic",
//             source: "ai",
//             aiScore: rec.score || rec.relevance_score || 75,
//             aiReason: rec.reason || "AI recommended based on your search"
//           });
//           console.log(`   ✅ Matched course: ${course.title} (Score: ${rec.score || rec.relevance_score})`);
//         } else if (course && enrolledCourseIds.includes(course._id.toString())) {
//           console.log(`   ⏭️ Skipping enrolled course: ${course.title}`);
//         } else if (!course) {
//           console.log(`   ❌ Could not find course for recommendation: ${rec.course_id} - ${rec.title || 'No title'}`);
//         }
//       }
      
//       console.log(`✅ AI Search returning ${results.length} results with learning outcomes`);
      
//       if (results.length > 0) {
//         return res.json({
//           success: true,
//           recommendations: results,
//           source: "ai-powered",
//           total: results.length,
//           query: query
//         });
//       } else {
//         console.log('⚠️ AI returned results but none could be matched to database courses');
        
//         // Last resort: Search for any programming courses as fallback
//         const fallbackCourses = await Course.find({
//           isPublishedToStudents: true,
//           type: "Programming",
//           _id: { $nin: enrolledCourseIds }
//         }).limit(parseInt(limit)).populate('instructorId', 'name');
        
//         if (fallbackCourses.length > 0) {
//           const fallbackResults = fallbackCourses.map((course, idx) => ({
//             course: {
//               _id: course._id,
//               title: course.title,
//               type: course.type,
//               benefits: course.benefits,
//               whatStudentsAchieve: course.whatStudentsAchieve,
//               pricingType: course.pricingType,
//               studentPrice: course.studentPrice || course.price,
//               coverPhoto: course.coverPhoto,
//               instructorId: course.instructorId,
//               enrolledStudents: course.enrolledStudents,
//               sections: course.sections,
//               rating: course.rating || 4.5,
//               learning_outcomes: []
//             },
//             score: 70 - (idx * 5),
//             reason: "Programming course recommended for you",
//             match_type: "fallback",
//             source: "fallback",
//             aiScore: 70 - (idx * 5),
//             aiReason: "Based on your interest in programming"
//           }));
          
//           return res.json({
//             success: true,
//             recommendations: fallbackResults,
//             source: "fallback-programming",
//             total: fallbackResults.length,
//             query: query
//           });
//         }
        
//         return res.json({
//           success: true,
//           recommendations: [],
//           source: "ai-powered",
//           total: 0,
//           query: query,
//           message: "No matching courses found in database"
//         });
//       }
//     }
    
//     // ========== FALLBACK: only if AI returns nothing ==========
//     console.log('⚠️ No AI recommendations, falling back to MongoDB search');
//     const searchWords = query.trim().split(' ');
//     const searchRegex = new RegExp(searchWords.join('|'), 'i');
    
//     const courses = await Course.find({
//       isPublishedToStudents: true,
//       _id: { $nin: enrolledCourseIds },
//       $or: [
//         { title: { $regex: searchRegex } },
//         { benefits: { $regex: searchRegex } },
//         { whatStudentsAchieve: { $regex: searchRegex } },
//         { type: { $regex: searchRegex } }
//       ]
//     })
//     .limit(parseInt(limit))
//     .populate('instructorId', 'name email');
    
//     const fallbackResults = courses.map((course, index) => ({
//       course: {
//         _id: course._id,
//         title: course.title,
//         type: course.type,
//         benefits: course.benefits,
//         whatStudentsAchieve: course.whatStudentsAchieve,
//         pricingType: course.pricingType,
//         studentPrice: course.studentPrice || course.price,
//         coverPhoto: course.coverPhoto,
//         instructorId: course.instructorId,
//         enrolledStudents: course.enrolledStudents,
//         sections: course.sections,
//         rating: course.rating || 4.5,
//         learning_outcomes: [],
//         key_skills: []
//       },
//       score: Math.max(60 - (index * 5), 30),
//       reason: "Based on your search keywords (fallback)",
//       match_type: "keyword-fallback",
//       source: "fallback",
//       aiScore: Math.max(60 - (index * 5), 30),
//       aiReason: "Found based on keyword matching"
//     }));
    
//     return res.json({
//       success: true,
//       recommendations: fallbackResults,
//       source: "fallback-keyword",
//       total: fallbackResults.length,
//       query: query
//     });
    
//   } catch (error) {
//     console.error('AI search error:', error);
    
//     // Ultimate fallback: simple MongoDB search
//     try {
//       const { query, limit = 12 } = req.query;
//       const student = await Student.findById(req.user.id);
//       const searchWords = query.trim().split(' ');
//       const searchRegex = new RegExp(searchWords.join('|'), 'i');
      
//       const fallbackCourses = await Course.find({
//         isPublishedToStudents: true,
//         _id: { $nin: student.enrolledCourses },
//         $or: [
//           { title: { $regex: searchRegex } },
//           { benefits: { $regex: searchRegex } }
//         ]
//       })
//       .limit(parseInt(limit))
//       .populate('instructorId', 'name');
      
//       const emergencyResults = fallbackCourses.map((course, index) => ({
//         course: course,
//         score: Math.max(40 - (index * 2), 20),
//         reason: "Emergency fallback - AI service unavailable",
//         source: "emergency-fallback",
//         aiScore: Math.max(40 - (index * 2), 20),
//         aiReason: "AI service temporarily unavailable"
//       }));
      
//       return res.json({
//         success: true,
//         recommendations: emergencyResults,
//         source: "emergency-fallback",
//         total: emergencyResults.length,
//         query: query
//       });
//     } catch (fallbackError) {
//       console.error('Fallback search also failed:', fallbackError);
//       return res.status(500).json({
//         success: false,
//         message: error.message
//       });
//     }
//   }
// };



// @desc    AI-Powered Course Search (FIXED - only returns courses with AI score > 0)
// @route   GET /api/students/ai-search







exports.aiSearchCourses = async (req, res) => {
  try {
    const { query, limit = 12 } = req.query;
    const studentId = req.user.id;

    if (!query || query.trim().length < 2) {
      return res.status(400).json({ 
        success: false, 
        message: "Please enter at least 2 characters for search" 
      });
    }

    console.log(`🔍 AI Search: "${query}" for student ${studentId}`);

    // Get student's enrolled courses to exclude
    const student = await Student.findById(studentId);
    const enrolledCourseIds = student.enrolledCourses.map(id => id.toString());

    // Get AI recommendations from Python service
    let aiRecommendations = await mlService.getRecommendations(query, studentId, parseInt(limit));
    
    // Log what we got from Python service
    console.log(`📡 AI Service returned: ${aiRecommendations?.length || 0} recommendations`);
    if (aiRecommendations && aiRecommendations.length > 0) {
      console.log(`   First recommendation:`, JSON.stringify(aiRecommendations[0], null, 2));
    }
    
    // If AI service returns results, USE THEM - no fallback unless empty
    if (aiRecommendations && aiRecommendations.length > 0) {
      console.log(`✅ Processing ${aiRecommendations.length} AI recommendations...`);
      
      // Extract course IDs
      const courseIds = [];
      for (const rec of aiRecommendations) {
        if (rec.course_id) {
          courseIds.push(rec.course_id);
        }
      }
      
      console.log(`   Looking up course IDs:`, courseIds);
      
      // Fetch courses from DB
      let courses = [];
      if (courseIds.length > 0) {
        courses = await Course.find({ 
          _id: { $in: courseIds },
          isPublishedToStudents: true
        }).populate('instructorId', 'name email');
        
        console.log(`   Found ${courses.length} courses in database by direct ID match`);
      }
      
      // Combine results: ONLY include courses where AI score > 0
      const results = [];
      for (const rec of aiRecommendations) {
        // Find the course
        let course = courses.find(c => c._id.toString() === rec.course_id);
        
        if (course && !enrolledCourseIds.includes(course._id.toString())) {
          // CRITICAL: Only include if AI score > 0
          const aiScore = rec.score || rec.relevance_score || 0;
          
          if (aiScore > 0) {
            results.push({
              course: {
                _id: course._id,
                title: course.title,
                type: course.type,
                benefits: course.benefits,
                whatStudentsAchieve: course.whatStudentsAchieve,
                pricingType: course.pricingType,
                studentPrice: course.studentPrice || course.price,
                coverPhoto: course.coverPhoto,
                instructorId: course.instructorId,
                enrolledStudents: course.enrolledStudents,
                sections: course.sections,
                rating: course.rating || 4.5,
                learning_outcomes: rec.learning_outcomes || [],
                key_skills: rec.key_skills || []
              },
              score: aiScore,
              reason: rec.reason || "AI recommended based on your search",
              match_type: rec.match_type || "semantic",
              source: "ai",
              aiScore: aiScore,
              aiReason: rec.reason || "AI recommended based on your search"
            });
            console.log(`   ✅ Matched course: ${course.title} (AI Score: ${aiScore}%)`);
          } else {
            console.log(`   ❌ Skipping course with 0% AI score: ${course.title}`);
          }
        } else if (course && enrolledCourseIds.includes(course._id.toString())) {
          console.log(`   ⏭️ Skipping enrolled course: ${course.title}`);
        } else if (!course) {
          console.log(`   ❌ Could not find course for ID: ${rec.course_id}`);
        }
      }
      
      console.log(`✅ AI Search returning ${results.length} results (filtered by AI score > 0)`);
      
      if (results.length > 0) {
        return res.json({
          success: true,
          recommendations: results,
          source: "ai-powered",
          total: results.length,
          query: query
        });
      } else {
        console.log('⚠️ No courses with AI score > 0 found');
        
        // Try to find any courses in the same category as a fallback
        // Extract the main intent from the query
        const queryLower = query.toLowerCase();
        let categoryHint = null;
        
        if (queryLower.includes('music') || queryLower.includes('song') || queryLower.includes('sing')) {
          categoryHint = 'Music';
        } else if (queryLower.includes('program') || queryLower.includes('code') || queryLower.includes('java') || queryLower.includes('python')) {
          categoryHint = 'Programming';
        } else if (queryLower.includes('design') || queryLower.includes('draw')) {
          categoryHint = 'Design';
        } else if (queryLower.includes('business') || queryLower.includes('market')) {
          categoryHint = 'Business';
        } else if (queryLower.includes('photo') || queryLower.includes('camera')) {
          categoryHint = 'Photography';
        }
        
        if (categoryHint) {
          const categoryCourses = await Course.find({
            isPublishedToStudents: true,
            type: categoryHint,
            _id: { $nin: enrolledCourseIds }
          }).limit(parseInt(limit)).populate('instructorId', 'name');
          
          if (categoryCourses.length > 0) {
            const fallbackResults = categoryCourses.map((course, idx) => ({
              course: {
                _id: course._id,
                title: course.title,
                type: course.type,
                benefits: course.benefits,
                whatStudentsAchieve: course.whatStudentsAchieve,
                pricingType: course.pricingType,
                studentPrice: course.studentPrice || course.price,
                coverPhoto: course.coverPhoto,
                instructorId: course.instructorId,
                enrolledStudents: course.enrolledStudents,
                sections: course.sections,
                rating: course.rating || 4.5,
                learning_outcomes: []
              },
              score: 60 - (idx * 5),
              reason: `Found in ${categoryHint} category based on your search`,
              match_type: "category-fallback",
              source: "fallback",
              aiScore: 60 - (idx * 5),
              aiReason: `Recommended based on your interest in ${categoryHint}`
            }));
            
            return res.json({
              success: true,
              recommendations: fallbackResults,
              source: "category-fallback",
              total: fallbackResults.length,
              query: query
            });
          }
        }
        
        return res.json({
          success: true,
          recommendations: [],
          source: "ai-powered",
          total: 0,
          query: query,
          message: "No relevant courses found with good match scores"
        });
      }
    }
    
    // ========== FALLBACK: only if AI returns nothing ==========
    console.log('⚠️ No AI recommendations, falling back to MongoDB search');
    const searchWords = query.trim().split(' ');
    const searchRegex = new RegExp(searchWords.join('|'), 'i');
    
    const courses = await Course.find({
      isPublishedToStudents: true,
      _id: { $nin: enrolledCourseIds },
      $or: [
        { title: { $regex: searchRegex } },
        { benefits: { $regex: searchRegex } },
        { whatStudentsAchieve: { $regex: searchRegex } },
        { type: { $regex: searchRegex } }
      ]
    })
    .limit(parseInt(limit))
    .populate('instructorId', 'name email');
    
    const fallbackResults = courses.map((course, index) => ({
      course: {
        _id: course._id,
        title: course.title,
        type: course.type,
        benefits: course.benefits,
        whatStudentsAchieve: course.whatStudentsAchieve,
        pricingType: course.pricingType,
        studentPrice: course.studentPrice || course.price,
        coverPhoto: course.coverPhoto,
        instructorId: course.instructorId,
        enrolledStudents: course.enrolledStudents,
        sections: course.sections,
        rating: course.rating || 4.5,
        learning_outcomes: [],
        key_skills: []
      },
      score: Math.max(60 - (index * 5), 30),
      reason: "Based on your search keywords (fallback)",
      match_type: "keyword-fallback",
      source: "fallback",
      aiScore: Math.max(60 - (index * 5), 30),
      aiReason: "Found based on keyword matching"
    }));
    
    return res.json({
      success: true,
      recommendations: fallbackResults,
      source: "fallback-keyword",
      total: fallbackResults.length,
      query: query
    });
    
  } catch (error) {
    console.error('AI search error:', error);
    
    // Ultimate fallback: simple MongoDB search
    try {
      const { query, limit = 12 } = req.query;
      const student = await Student.findById(req.user.id);
      const searchWords = query.trim().split(' ');
      const searchRegex = new RegExp(searchWords.join('|'), 'i');
      
      const fallbackCourses = await Course.find({
        isPublishedToStudents: true,
        _id: { $nin: student.enrolledCourses },
        $or: [
          { title: { $regex: searchRegex } },
          { benefits: { $regex: searchRegex } }
        ]
      })
      .limit(parseInt(limit))
      .populate('instructorId', 'name');
      
      const emergencyResults = fallbackCourses.map((course, index) => ({
        course: course,
        score: Math.max(40 - (index * 2), 20),
        reason: "Emergency fallback - AI service unavailable",
        source: "emergency-fallback",
        aiScore: Math.max(40 - (index * 2), 20),
        aiReason: "AI service temporarily unavailable"
      }));
      
      return res.json({
        success: true,
        recommendations: emergencyResults,
        source: "emergency-fallback",
        total: emergencyResults.length,
        query: query
      });
    } catch (fallbackError) {
      console.error('Fallback search also failed:', fallbackError);
      return res.status(500).json({ 
        success: false, 
        message: error.message 
      });
    }
  }
};



// @desc    Get Personalized Recommendations based on student profile
// @route   GET /api/students/personalized-recommendations
exports.getPersonalizedRecommendations = async (req, res) => {
  try {
    const studentId = req.user.id;
    const student = await Student.findById(studentId);
    
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    // Build search query from student profile
    let searchTerms = [];
    
    if (student.interestedCourseType && student.interestedCourseType !== 'All') {
      searchTerms.push(student.interestedCourseType);
    }
    
    if (student.major) {
      searchTerms.push(student.major);
    }
    
    // Add education level context
    if (student.educationStatus) {
      const levelMap = {
        'High School': 'beginner',
        'Undergraduate': 'intermediate',
        'Graduate': 'advanced',
        'Post Graduate': 'advanced',
        'Working Professional': 'professional'
      };
      if (levelMap[student.educationStatus]) {
        searchTerms.push(levelMap[student.educationStatus]);
      }
    }
    
    const searchQuery = searchTerms.length > 0 ? searchTerms.join(' ') : 'popular courses';
    
    console.log(`🎯 Personalized recommendations for ${student.name}: "${searchQuery}"`);
    
    const recommendations = await mlService.getRecommendations(searchQuery, studentId, 8);
    
    if (!recommendations || recommendations.length === 0) {
      // Fallback: Get popular courses
      const popularCourses = await Course.find({
        isPublishedToStudents: true,
        _id: { $nin: student.enrolledCourses }
      })
      .sort({ enrolledStudents: -1 })
      .limit(8)
      .populate('instructorId', 'name');
      
      return res.json({ success: true, recommendations: popularCourses, source: "popular-fallback" });
    }
    
    const courseIds = recommendations.map(r => r.course_id);
    const courses = await Course.find({ _id: { $in: courseIds } })
      .populate('instructorId', 'name');
    
    // Sort courses in the same order as recommendations
    const sortedCourses = recommendations.map(rec => 
      courses.find(c => c._id.toString() === rec.course_id)
    ).filter(c => c);
    
    res.json({
      success: true,
      recommendations: sortedCourses,
      source: "personalized-ai"
    });
    
  } catch (error) {
    console.error('Personalized recommendations error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get Similar Courses (for course detail page)
// @route   GET /api/students/similar-courses/:courseId
exports.getSimilarCourses = async (req, res) => {
  try {
    const { courseId } = req.params;
    const studentId = req.user.id;
    
    // Get the current course to build search query from its content
    const currentCourse = await Course.findById(courseId);
    if (!currentCourse) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }
    
    // Build search query from current course
    let searchQuery = `${currentCourse.title} ${currentCourse.type}`;
    
    const similarCourses = await mlService.getRecommendations(searchQuery, studentId, 6);
    
    if (!similarCourses || similarCourses.length === 0) {
      return res.json({ success: true, similarCourses: [] });
    }
    
    const student = await Student.findById(studentId);
    const enrolledIds = student.enrolledCourses.map(id => id.toString());
    
    const courseIds = similarCourses.map(c => c.course_id).filter(id => id !== courseId);
    const courses = await Course.find({ 
      _id: { $in: courseIds },
      _id: { $nin: enrolledIds }
    }).populate('instructorId', 'name');
    
    const results = similarCourses.map(sim => {
      const course = courses.find(c => c._id.toString() === sim.course_id);
      return course ? { course, similarity: sim.score } : null;
    }).filter(Boolean);
    
    res.json({ success: true, similarCourses: results });
    
  } catch (error) {
    console.error('Similar courses error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// PUBLIC: Get all published courses (no authentication required)
exports.getPublicCourses = async (req, res) => {
  try {
    const courses = await Course.find({ 
      isPublishedToStudents: true,
      status: "published"
    })
    .select("title type benefits whatStudentsAchieve pricingType studentPrice coverPhoto instructorId enrolledStudents")
    .populate("instructorId", "name")
    .limit(12)
    .sort({ createdAt: -1 });
    
    // Transform data for public display
    const formattedCourses = courses.map(course => ({
      _id: course._id,
      title: course.title,
      type: course.type,
      benefits: course.benefits?.substring(0, 150) + (course.benefits?.length > 150 ? "..." : ""),
      pricingType: course.pricingType,
      price: course.studentPrice || course.price || 0,
      coverPhoto: course.coverPhoto,
      instructorName: course.instructorId?.name || "Expert Instructor",
      enrolledCount: course.enrolledStudents?.length || 0,
      whatStudentsAchieve: course.whatStudentsAchieve
    }));
    
    res.json({
      success: true,
      courses: formattedCourses,
      total: formattedCourses.length
    });
  } catch (error) {
    console.error("Get public courses error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};





// Get instructor details for student (public view)
exports.getInstructorDetails = async (req, res) => {
  try {
    const { instructorId } = req.params;
    
    const instructor = await Instructor.findById(instructorId)
      .select('name email expertise bio profileImage education teachingAreas awards contactNumber address socialLinks createdAt');
    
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
    console.error("Get instructor details error:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};