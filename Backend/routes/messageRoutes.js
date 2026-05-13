// routes/messageRoutes.js
const express = require("express");
const {
  sendMessage,
  getMyMessages,
  getConversation,
  getUnreadCount,
  getAvailableRecipients,
} = require("../controllers/messageController");
const { protectInstructor, protectStudent, protectAdmin } = require("../middleware/auth");

const router = express.Router();

// Protect all routes - can be used by all authenticated users
router.use(async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ success: false, message: "Not authorized" });
  }
  
  try {
    const jwt = require("jsonwebtoken");
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    const Instructor = require("../models/Instructor");
    const Student = require("../models/Student");
    const Admin = require("../models/Admin");
    
    let user = await Instructor.findById(decoded.id);
    if (user) {
      req.user = user;
      req.user.role = "instructor";
    } else {
      user = await Student.findById(decoded.id);
      if (user) {
        req.user = user;
        req.user.role = "student";
      } else {
        user = await Admin.findById(decoded.id);
        if (user) {
          req.user = user;
          req.user.role = "admin";
        }
      }
    }
    
    if (!user) {
      return res.status(401).json({ success: false, message: "Not authorized" });
    }
    
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: "Not authorized" });
  }
});

router.post("/send", sendMessage);
router.get("/my-messages", getMyMessages);
router.get("/conversation/:otherUserId/:otherUserModel", getConversation);
router.get("/unread-count", getUnreadCount);
router.get("/recipients", getAvailableRecipients);

module.exports = router;