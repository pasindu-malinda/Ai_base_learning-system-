


const Instructor = require('../models/Instructor');
const jwt = require('jsonwebtoken');

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d'
  });
};

// REGISTER
exports.registerInstructor = async (req, res) => {
  try {
    const { name, email, password, expertise } = req.body;

    // Check if instructor exists
    const instructorExists = await Instructor.findOne({ email });
    if (instructorExists) {
      return res.status(400).json({
        success: false,
        message: "Instructor already exists"
      });
    }

    // Create instructor
    const instructor = await Instructor.create({
      name,
      email,
      password,
      expertise: expertise || "Instructor"
    });

    res.status(201).json({
      success: true,
      token: generateToken(instructor._id),
      instructor: {
        id: instructor._id,
        name: instructor.name,
        email: instructor.email,
        expertise: instructor.expertise,
        role: instructor.role,
        createdAt: instructor.createdAt
      }
    });

  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Server error"
    });
  }
};

// LOGIN
exports.loginInstructor = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if email and password are provided
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide email and password"
      });
    }

    // Find instructor with password
    const instructor = await Instructor.findOne({ email }).select('+password');
    if (!instructor) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials"
      });
    }

    // Check password
    const isMatch = await instructor.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials"
      });
    }

    res.json({
      success: true,
      token: generateToken(instructor._id),
      instructor: {
        id: instructor._id,
        name: instructor.name,
        email: instructor.email,
        expertise: instructor.expertise,
        role: instructor.role
      }
    });

  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Server error"
    });
  }
};

// GET PROFILE
// GET PROFILE - Updated to return all fields
exports.getMe = async (req, res) => {
  try {
    const instructor = await Instructor.findById(req.user.id)
      .populate('courses', 'title type status enrolledStudents');

    if (!instructor) {
      return res.status(404).json({
        success: false,
        message: "Instructor not found"
      });
    }

    res.json({
      success: true,
      instructor: {
        id: instructor._id,
        name: instructor.name,
        email: instructor.email,
        expertise: instructor.expertise,
        bio: instructor.bio || "",
        profileImage: instructor.profileImage || "",
        education: instructor.education || [],
        teachingAreas: instructor.teachingAreas || [],
        awards: instructor.awards || [],
        contactNumber: instructor.contactNumber || "",
        address: instructor.address || "",
        socialLinks: instructor.socialLinks || {
          linkedin: "",
          twitter: "",
          website: "",
          facebook: "",
          instagram: ""
        },
        role: instructor.role,
        courses: instructor.courses,
        isActive: instructor.isActive,
        createdAt: instructor.createdAt,
        updatedAt: instructor.updatedAt
      }
    });

  } catch (error) {
    console.error("Get profile error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Server error"
    });
  }
};

// UPDATE PROFILE
exports.updateProfile = async (req, res) => {
  try {
    const { name, expertise, bio } = req.body;

    const instructor = await Instructor.findById(req.user.id);
    
    if (!instructor) {
      return res.status(404).json({
        success: false,
        message: "Instructor not found"
      });
    }

    // Update only provided fields
    if (name) instructor.name = name;
    if (expertise) instructor.expertise = expertise;
    if (bio) instructor.bio = bio;

    await instructor.save();

    res.json({
      success: true,
      instructor: {
        id: instructor._id,
        name: instructor.name,
        email: instructor.email,
        expertise: instructor.expertise,
        bio: instructor.bio,
        role: instructor.role
      }
    });

  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Server error"
    });
  }
};

// CHANGE PASSWORD
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Please provide current and new password"
      });
    }

    const instructor = await Instructor.findById(req.user.id).select('+password');
    
    if (!instructor) {
      return res.status(404).json({
        success: false,
        message: "Instructor not found"
      });
    }

    // Check current password
    const isMatch = await instructor.matchPassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Current password is incorrect"
      });
    }

    // Update password
    instructor.password = newPassword;
    await instructor.save();

    res.json({
      success: true,
      message: "Password updated successfully"
    });

  } catch (error) {
    console.error("Change password error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Server error"
    });
  }
};

// LOGOUT
exports.logoutInstructor = async (req, res) => {
  try {
    res.json({
      success: true,
      message: "Logged out successfully"
    });
  } catch (error) {
    console.error("Logout error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Server error"
    });
  }
};
































// Add to instructorController.js

// UPDATE FULL PROFILE with all new fields
exports.updateFullProfile = async (req, res) => {
  try {
    const { 
      name, 
      expertise, 
      bio, 
      education, 
      teachingAreas, 
      awards, 
      contactNumber,
      address,
      socialLinks 
    } = req.body;

    const instructor = await Instructor.findById(req.user.id);
    
    if (!instructor) {
      return res.status(404).json({
        success: false,
        message: "Instructor not found"
      });
    }

    // Update basic info
    if (name) instructor.name = name;
    if (expertise) instructor.expertise = expertise;
    if (bio) instructor.bio = bio;
    if (contactNumber) instructor.contactNumber = contactNumber;
    if (address) instructor.address = address;
    
    // Update arrays
    if (education) instructor.education = education;
    if (teachingAreas) instructor.teachingAreas = teachingAreas;
    if (awards) instructor.awards = awards;
    if (socialLinks) instructor.socialLinks = socialLinks;

    await instructor.save();

    res.json({
      success: true,
      instructor: {
        id: instructor._id,
        name: instructor.name,
        email: instructor.email,
        expertise: instructor.expertise,
        bio: instructor.bio,
        profileImage: instructor.profileImage,
        education: instructor.education,
        teachingAreas: instructor.teachingAreas,
        awards: instructor.awards,
        contactNumber: instructor.contactNumber,
        address: instructor.address,
        socialLinks: instructor.socialLinks,
        role: instructor.role
      }
    });

  } catch (error) {
    console.error("Update full profile error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Server error"
    });
  }
};

// UPLOAD PROFILE IMAGE
exports.uploadProfileImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }
    
    const fileUrl = `/uploads/profiles/${req.file.filename}`;
    
    const instructor = await Instructor.findById(req.user.id);
    if (!instructor) {
      return res.status(404).json({ success: false, message: "Instructor not found" });
    }
    
    instructor.profileImage = fileUrl;
    await instructor.save();
    
    res.json({
      success: true,
      message: "Profile image uploaded successfully",
      url: fileUrl,
    });
  } catch (error) {
    console.error("Upload profile image error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};