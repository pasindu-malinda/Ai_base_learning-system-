// controllers/messageController.js
const Message = require("../models/Message");
const Instructor = require("../models/Instructor");
const Student = require("../models/Student");
const Admin = require("../models/Admin");

// Send a new message
exports.sendMessage = async (req, res) => {
  try {
    const { receiverId, receiverModel, subject, message, parentMessageId } = req.body;
    const senderId = req.user.id;
    const senderModel = req.user.role === "instructor" ? "Instructor" : req.user.role === "admin" ? "Admin" : "Student";
    const senderName = req.user.name;

    // Get receiver name
    let receiverName = "";
    if (receiverModel === "Instructor") {
      const receiver = await Instructor.findById(receiverId);
      receiverName = receiver?.name || "Unknown";
    } else if (receiverModel === "Student") {
      const receiver = await Student.findById(receiverId);
      receiverName = receiver?.name || "Unknown";
    } else if (receiverModel === "Admin") {
      const receiver = await Admin.findById(receiverId);
      receiverName = receiver?.name || "Admin";
    }

    const newMessage = await Message.create({
      senderId,
      senderModel,
      senderName,
      receiverId,
      receiverModel,
      receiverName,
      subject,
      message,
      parentMessageId: parentMessageId || null,
    });

    res.status(201).json({
      success: true,
      message: "Message sent successfully",
      data: newMessage,
    });
  } catch (error) {
    console.error("Send message error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all messages for logged in user
exports.getMyMessages = async (req, res) => {
  try {
    const userId = req.user.id;
    const userModel = req.user.role === "instructor" ? "Instructor" : req.user.role === "admin" ? "Admin" : "Student";

    const messages = await Message.find({
      $or: [
        { senderId: userId, senderModel: userModel },
        { receiverId: userId, receiverModel: userModel },
      ],
    }).sort({ createdAt: -1 });

    // Group messages by conversation
    const conversations = new Map();
    
    messages.forEach((msg) => {
      const otherPartyId = msg.senderId.toString() === userId ? msg.receiverId.toString() : msg.senderId.toString();
      const otherPartyModel = msg.senderId.toString() === userId ? msg.receiverModel : msg.senderModel;
      const otherPartyName = msg.senderId.toString() === userId ? msg.receiverName : msg.senderName;
      
      const key = `${otherPartyModel}-${otherPartyId}`;
      if (!conversations.has(key)) {
        conversations.set(key, {
          otherPartyId,
          otherPartyModel,
          otherPartyName,
          messages: [],
          lastMessage: null,
        });
      }
      
      const conv = conversations.get(key);
      conv.messages.push(msg);
      if (!conv.lastMessage || msg.createdAt > conv.lastMessage.createdAt) {
        conv.lastMessage = msg;
      }
    });

    res.status(200).json({
      success: true,
      count: messages.length,
      conversations: Array.from(conversations.values()),
    });
  } catch (error) {
    console.error("Get messages error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get conversation with specific user
exports.getConversation = async (req, res) => {
  try {
    const { otherUserId, otherUserModel } = req.params;
    const userId = req.user.id;
    const userModel = req.user.role === "instructor" ? "Instructor" : req.user.role === "admin" ? "Admin" : "Student";

    const messages = await Message.find({
      $or: [
        { senderId: userId, senderModel: userModel, receiverId: otherUserId, receiverModel: otherUserModel },
        { senderId: otherUserId, senderModel: otherUserModel, receiverId: userId, receiverModel: userModel },
      ],
    }).sort({ createdAt: 1 });

    // Mark messages as read
    await Message.updateMany(
      { senderId: otherUserId, receiverId: userId, isRead: false },
      { isRead: true, readAt: new Date() }
    );

    res.status(200).json({
      success: true,
      messages,
    });
  } catch (error) {
    console.error("Get conversation error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get unread message count
exports.getUnreadCount = async (req, res) => {
  try {
    const userId = req.user.id;
    const userModel = req.user.role === "instructor" ? "Instructor" : req.user.role === "admin" ? "Admin" : "Student";

    const count = await Message.countDocuments({
      receiverId: userId,
      receiverModel: userModel,
      isRead: false,
    });

    res.status(200).json({
      success: true,
      count,
    });
  } catch (error) {
    console.error("Get unread count error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get available recipients for messaging


// Get available recipients for messaging
exports.getAvailableRecipients = async (req, res) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.role;

    let recipients = [];

    if (userRole === "admin") {
      // Admin can message instructors and students
      const Instructor = require("../models/Instructor");
      const instructors = await Instructor.find({}, "name email");
      recipients.push(
        ...instructors.map((i) => ({
          id: i._id,
          name: i.name,
          email: i.email,
          model: "Instructor",
        }))
      );

      const Student = require("../models/Student");
      const students = await Student.find({}, "name email");
      recipients.push(
        ...students.map((s) => ({
          id: s._id,
          name: s.name,
          email: s.email,
          model: "Student",
        }))
      );
    } else if (userRole === "instructor") {
      // Get all admins
      const Admin = require("../models/Admin");
      const admins = await Admin.find({}, "name email");
      recipients.push(
        ...admins.map((a) => ({
          id: a._id,
          name: a.name,
          email: a.email,
          model: "Admin",
        }))
      );

      // Get all students (optionally only those enrolled in instructor's courses)
      const Student = require("../models/Student");
      const students = await Student.find({}, "name email");
      recipients.push(
        ...students.map((s) => ({
          id: s._id,
          name: s.name,
          email: s.email,
          model: "Student",
        }))
      );
    } else if (userRole === "student") {
      // Students can message instructors and admins
      const Instructor = require("../models/Instructor");
      const instructors = await Instructor.find({}, "name email");
      recipients.push(
        ...instructors.map((i) => ({
          id: i._id,
          name: i.name,
          email: i.email,
          model: "Instructor",
        }))
      );

      const Admin = require("../models/Admin");
      const admins = await Admin.find({}, "name email");
      recipients.push(
        ...admins.map((a) => ({
          id: a._id,
          name: a.name,
          email: a.email,
          model: "Admin",
        }))
      );
    }

    res.status(200).json({
      success: true,
      recipients,
    });
  } catch (error) {
    console.error("Get recipients error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};